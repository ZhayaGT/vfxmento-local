export function mountCheckout(root, {product = 'credits', orderId = null, onPaid = () => {}, onReturn = () => {}, onReset = () => {}, onNavigate = url => location.assign(url)} = {}) {
  const element = id => root.querySelector('#' + id);
  const money = cents => (cents / 100).toFixed(2);
  const baseStorageKey = 'vfx-epay-order-' + product;
  let storageKey = baseStorageKey;
  let currentOrder = null;
  let requestId = null;
  let currentUser = null;
  let checkoutEnabled = false;
  let countdownTimer = null;
  let refreshTimer = null;
  let paidOrder = null;
  let disposed = false;
  const lifecycle = new AbortController();
  const listen = (target, name, handler) => target.addEventListener(name, handler, {signal: lifecycle.signal});
  let querying = false;
  let lastOrder = null;
  let confirmationWaitUntil = 0;
  let checkoutConfig = null;
  let submittedInput = null;
  let selectedAmount = null;
  let creating = false;
  let cancelling = false;
  let navigating = false;
  let dismissed = false;
  const amountInputs = new Map();
  const amountSelectors = new Map();
  const amountLabels = new Map();

  function validAmount(amount) {
    return checkoutConfig?.recharge.custom
      ? Number.isSafeInteger(amount) && amount >= checkoutConfig.recharge.minYuan && amount <= checkoutConfig.recharge.maxYuan
      : (checkoutConfig?.fixedAmountsCents?.[element('payment-type').value] || []).includes(amount * 100);
  }
  function selectAmount(amount, updateInput = true) {
    selectedAmount = amount;
    if (checkoutConfig.recharge.custom && updateInput) element('custom-amount').value = String(amount);
    for (const [value, input] of amountInputs) input.checked = value === amount;
    const valid = validAmount(amount);
    element('custom-amount').ariaInvalid = String(!valid);
    element('recharge-preview').textContent = valid ? `充值 ¥${amount}，到账 ${amount * checkoutConfig.recharge.pointsPerYuan} 积分。`
      : `请输入 ${checkoutConfig.recharge.minYuan}–${checkoutConfig.recharge.maxYuan} 元的整数金额。`;
    element('pay').textContent = valid ? '充值 ¥' + amount : '充值积分';
    updateSelection();
  }

  function updateSelection() {
    if (!checkoutConfig) return;
    const available = checkoutConfig.fixedAmountsCents?.[element('payment-type').value] || [];
    const locked = creating || !!(requestId && submittedInput && !currentOrder);
    for (const [amount, input] of amountInputs) {
      const allowed = validAmount(amount);
      input.disabled = locked || !allowed;
      amountLabels.get(amount).hidden = !allowed;
    }
    element('custom-amount').disabled = locked;
    element('amount-minus').disabled = locked || selectedAmount <= checkoutConfig.recharge.minYuan;
    element('amount-plus').disabled = locked || selectedAmount >= checkoutConfig.recharge.maxYuan;
    element('payment-type').disabled = locked;
    element('pay').disabled = !checkoutEnabled || locked || !validAmount(selectedAmount);
    const member = checkoutConfig.packages.find(pack => pack.id === element('package').value);
    element('buy-membership').disabled = !checkoutEnabled || locked || !available.includes(member?.priceCents);
    element('package').disabled = locked;
    if (element('test-pay')) element('test-pay').disabled = locked;
    const ready = product === 'membership' ? available.includes(member?.priceCents) : checkoutConfig.recharge.custom
      ? checkoutConfig.recharge.maxYuan >= checkoutConfig.recharge.minYuan : checkoutConfig.recharge.amountsYuan.some(amount => available.includes(amount * 100));
    element('channel-note').textContent = !ready ? '此付款方式暂未开放' + (product === 'membership' ? '会员购买。' : '积分充值，请选择其他付款方式。')
      : '';
  }

  async function api(path, body) {
    const response = await fetch(path, {
      credentials: 'same-origin', cache: 'no-store', signal: lifecycle.signal,
      ...(body ? {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)} : {})
    });
    const result = await response.json();
    if (!response.ok) {
      const error = new Error(result.error || '请求未完成，请稍后重试。');
      error.status = response.status;
      throw error;
    }
    return result;
  }

  function remember(id) {
    currentOrder = id;
    try { sessionStorage.setItem(storageKey, JSON.stringify({id, requestId, userId: currentUser.id, submittedInput})); } catch {}
  }

  function clearTimers() {
    clearInterval(countdownTimer);
    clearTimeout(refreshTimer);
  }

  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    if (!disposed && !cancelling && currentOrder && ['pending', 'confirming'].includes(lastOrder?.status) &&
        performance.now() < confirmationWaitUntil && !document.hidden) {
      refreshTimer = setTimeout(() => query(true), Math.min(5000, confirmationWaitUntil - performance.now()));
    }
  }

  function renderOrder(order) {
    if (disposed) return;
    clearTimers();
    lastOrder = order;
    const receivedAt = performance.now();
    confirmationWaitUntil = receivedAt + Math.max(0, order.confirmationExpiresAt - order.serverTime);
    element('purchase').hidden = true;
    element('selection').hidden = true;
    element('result').hidden = false;
    element('order-details').textContent = `${order.name || '积分充值'} · ${order.points} 积分 · ¥${money(order.priceCents)}` + (order.reallyCents == null || order.reallyCents === order.priceCents || order.status === 'amount-unavailable' ? '' : ` · 实付金额 ¥${money(order.reallyCents)}`);
    element('order-number').textContent = '订单号 ' + order.id;
    element('query').hidden = order.status === 'paid';
    element('return-account').hidden = order.status !== 'paid';
    element('scan-instruction').textContent = order.type === 1 ? '请使用微信扫一扫' : '请使用支付宝扫一扫';
    element('payment-amount').textContent = '¥' + money(order.reallyCents ?? order.priceCents) + (order.manualAmount ? '，扫码后输入此金额' : '');
    let frameUrl = null;
    try {
      const url = new URL(order.cashierFrameUrl);
      const biz = JSON.parse(url.searchParams.get('biz_content'));
      if (order.provider === 'alipay' && url.origin === 'https://openapi.alipay.com' && url.pathname === '/gateway.do' &&
          !url.username && !url.password && url.searchParams.get('method') === 'alipay.trade.page.pay' &&
          ['app_id', 'sign', 'timestamp'].every(key => url.searchParams.get(key)) && String(biz.qr_pay_mode) === '4') frameUrl = url.href;
    } catch {}
    element('phone-help-text').textContent = frameUrl ? '点击“在支付宝网页付款”完成付款，然后返回这里确认到账。' : '保存付款码，在付款 App 的扫一扫中从相册识别。付款后返回这里确认到账。';
    const update = () => {
      const currentTime = order.serverTime + performance.now() - receivedAt;
      let status = order.status;
      if (['pending', 'confirming'].includes(status)) {
        if (currentTime >= order.confirmationExpiresAt) status = 'expired';
        else if (currentTime >= order.paymentClosesAt) status = 'confirming';
      }
      const titles = {paid: order.kind === 'membership' ? '会员已开通' : '积分已到账', pending: '请扫码付款', confirming: '正在确认付款', cancelled: '订单已取消', expired: '付款窗口已关闭', review: '付款待核对', 'amount-unavailable': '该档位暂时繁忙', 'configuration-required': '该档位定额收款码待配置'};
      const notes = {
        paid: order.kind === 'membership' ? '会员权益与周期积分已加入当前账号，可返回个人中心查看。' : '积分已加入当前账号，可返回个人中心查看。',
        'amount-unavailable': '当前金额已有待付款订单，请勿支付。可选择其他已开放档位，或稍后重新下单。',
        'configuration-required': '此金额暂未匹配到定额收款码。请联系站长配置后重新选择档位。',
        pending: order.provider === 'alipay' ? '付款后自动到账。关闭窗口后约1分钟取消未付单。' : order.manualAmount ? '扫码后输入显示金额，付款后等待到账确认。' : '付款后自动确认到账，请勿重复支付。',
        confirming: '扫码窗口已关闭，原订单继续确认付款。已付款请等待到账，请勿重复付款。',
        cancelled: '本站已取消此订单，请重新选择，勿再支付旧付款码。已付款仍会核对到账。',
        expired: order.provider === 'alipay' ? '订单已超时或关闭，请重新选择。若账单已显示支付成功，请查询原订单核对，勿重复付款。' : '付款确认期已结束。已付款请查询原订单，并提供付款账单联系站长核对，请勿重复付款。',
        review: '支付平台尚未确认到账，请保留原订单和付款账单联系站长核对。'
      };
      element('result-title').textContent = titles[status];
      element('payment-note').textContent = notes[status];
      element('new-order').hidden = !checkoutEnabled || !order.canCancel && ['pending', 'confirming', 'review'].includes(status);
      element('new-order').textContent = order.canCancel ? '取消并重新选择' : '重新选择套餐';
      const canScan = status === 'pending' && (!!order.qrCode || !!frameUrl);
      element('scan-payment').hidden = !canScan;
      element('payment-qr').hidden = !order.qrCode;
      element('save-qr').hidden = !order.qrCode;
      const frame = element('alipay-cashier');
      frame.hidden = !canScan || !frameUrl;
      if (canScan && frameUrl) { if (frame.src !== frameUrl) frame.src = frameUrl; }
      else frame.removeAttribute('src');
      if (canScan && order.qrCode) {
        element('payment-qr').src = order.qrCode;
        element('save-qr').href = order.qrCode;
      } else {
        element('payment-qr').removeAttribute('src');
        element('save-qr').removeAttribute('href');
      }
      element('alipay-web').hidden = !canScan || order.manualAmount || !order.webPayUrl;
      const deadline = status === 'pending' ? order.paymentClosesAt : order.confirmationExpiresAt;
      const seconds = Math.max(0, Math.ceil((deadline - currentTime) / 1000));
      element('countdown').textContent = ['pending', 'confirming'].includes(status)
        ? (status === 'pending' ? order.provider === 'alipay' ? '付款剩余 ' : '扫码剩余 ' : '付款确认剩余 ') + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
        : '';
      if (!['pending', 'confirming'].includes(status)) clearInterval(countdownTimer);
      return ['pending', 'confirming'].includes(status);
    };
    if (update()) countdownTimer = setInterval(update, 1000);
    if (order.status === 'paid' && paidOrder !== order.id) {
      paidOrder = order.id;
      try {
        sessionStorage.setItem('vfx-epay-completed-' + currentUser.id + '-' + order.id, '1');
        const saved = JSON.parse(sessionStorage.getItem(storageKey));
        if (saved?.id === order.id) sessionStorage.removeItem(storageKey);
      } catch {}
      onPaid({userId: currentUser.id, orderId: order.id, kind: order.kind});
    }
  }

  async function query(quiet = false) {
    if (disposed || !currentOrder || querying || cancelling) return;
    querying = true;
    const id = currentOrder;
    clearTimeout(refreshTimer);
    element('purchase').hidden = true;
    element('result').hidden = false;
    element('order-number').textContent = '订单号 ' + currentOrder;
    element('query').disabled = true;
    if (!quiet) element('message').textContent = '正在核对付款结果…';
    try {
      const order = await api('/api/epay/order?id=' + encodeURIComponent(id));
      if (disposed || currentOrder !== id || cancelling) return;
      renderOrder(order);
      element('message').textContent = '';
    } catch (error) {
      if (disposed || currentOrder !== id || cancelling) return;
      element('message').textContent = error.message;
      if ([401, 403, 404, 409].includes(error.status)) {
        clearTimers();
        currentOrder = null;
        lastOrder = null;
        element('scan-payment').hidden = true;
        element('alipay-web').hidden = true;
        element('payment-qr').removeAttribute('src');
        element('alipay-cashier').removeAttribute('src');
        element('save-qr').removeAttribute('href');
        element('countdown').textContent = '';
        element('query').hidden = true;
        element('new-order').hidden = true;
      }
    } finally {
      querying = false;
      element('query').disabled = false;
      scheduleRefresh();
    }
  }

  listen(element('query'), 'click', () => query());
  listen(element('return-account'), 'click', event => { event.preventDefault(); onReturn(); });
  listen(element('alipay-web'), 'click', () => {
    if (lastOrder?.status !== 'pending' || element('scan-payment').hidden) return;
    try {
      const url = new URL(lastOrder.webPayUrl);
      if (lastOrder.manualAmount === false && url.origin === 'https://openapi.alipay.com' && url.pathname === '/gateway.do' &&
          !url.username && !url.password && ['alipay.trade.page.pay', 'alipay.trade.wap.pay'].includes(url.searchParams.get('method')) &&
          ['app_id', 'sign', 'timestamp', 'biz_content'].every(key => url.searchParams.get(key))) {
        navigating = true;
        onNavigate(url.href, {product, orderId: currentOrder});
      }
    } catch {}
  });
  listen(window, 'pageshow', () => { navigating = false; dismissed = false; if (currentOrder) void query(true); });
  listen(window, 'pagehide', () => { if (!navigating) void dismiss(); });
  listen(document, 'visibilitychange', () => {
    if (document.hidden) clearTimeout(refreshTimer);
    else if (currentOrder && lastOrder?.status !== 'paid') void query(true);
  });
  listen(element('new-order'), 'click', async () => {
    if (cancelling || creating) return;
    if (currentOrder && lastOrder?.canCancel) {
      const id = currentOrder;
      cancelling = true;
      clearTimers();
      element('new-order').disabled = true;
      element('query').disabled = true;
      element('scan-payment').hidden = true;
      element('payment-qr').removeAttribute('src');
      element('alipay-cashier').removeAttribute('src');
      element('save-qr').removeAttribute('href');
      element('countdown').textContent = '';
      element('message').textContent = '正在核对并关闭原订单…';
      try {
        const result = await api('/api/epay/cancel', {id});
        if (disposed || currentOrder !== id) return;
        if (result.status === 'paid') { renderOrder(result); element('message').textContent = '原订单已支付，已为你确认到账。'; return; }
        if (!['cancelled', 'expired'].includes(result.status)) throw new Error('尚未确认关闭原订单，请查询后重试。');
      } catch (error) {
        if (!disposed && currentOrder === id) {
          element('message').textContent = error.message;
          cancelling = false;
          await query(true);
          if (currentOrder === id && lastOrder?.status !== 'paid') element('message').textContent = error.message;
        }
        return;
      } finally {
        cancelling = false;
        element('new-order').disabled = false;
        element('query').disabled = false;
      }
    }
    clearTimers();
    currentOrder = null;
    lastOrder = null;
    requestId = null;
    submittedInput = null;
    element('resume-request').hidden = true;
    try { sessionStorage.removeItem(storageKey); } catch {}
    storageKey = baseStorageKey;
    onReset();
    element('result').hidden = true;
    element('selection').hidden = !checkoutEnabled;
    element('purchase').hidden = !checkoutEnabled || product === 'membership';
    element('message').textContent = checkoutEnabled ? '' : '收款通道正在配置，请稍后再来。';
    updateSelection();
  });

  async function createOrder(packageId, amountYuan, type = Number(element('payment-type').value), recovering = false) {
    if (disposed || creating || currentOrder) return;
    if (requestId && submittedInput && !recovering) {
      element('message').textContent = '请先继续核对上次下单请求，避免重复下单。';
      element('resume-request').hidden = false;
      return;
    }
    const testing = packageId === checkoutConfig.testPackage?.id;
    if (!recovering && !testing) {
      const price = packageId === checkoutConfig.recharge.id ? amountYuan * 100 : checkoutConfig.packages.find(pack => pack.id === packageId)?.priceCents;
      if (!(packageId === checkoutConfig.recharge.id && checkoutConfig.recharge.custom && validAmount(amountYuan)) && !(checkoutConfig.fixedAmountsCents?.[type] || []).includes(price)) {
        element('message').textContent = '此付款方式的当前档位暂未开放，请选择已开放的档位。';
        return;
      }
    }
    creating = true;
    dismissed = false;
    if (!recovering) storageKey = testing ? 'vfx-epay-order-test' : baseStorageKey;
    element('message').textContent = '正在创建付款订单…';
    requestId ||= crypto.randomUUID().replaceAll('-', '');
    submittedInput = {packageId, type, ...(amountYuan === undefined ? {} : {amountYuan})};
    remember(currentOrder);
    updateSelection();
    try {
      const account = await api('/api/account');
      if (disposed) return;
      if (account.user?.id !== currentUser.id) throw new Error('当前账号已变化，请刷新页面后重试。');
      const order = await api('/api/epay/orders', {...submittedInput, requestId});
      if (disposed) return;
      remember(order.id);
      element('resume-request').hidden = true;
      renderOrder(order);
      element('message').textContent = order.qrCode || order.cashierFrameUrl ? '' : '原订单已保存，请查询付款状态。';
      scheduleRefresh();
    } catch (error) {
      if (disposed) return;
      element('message').textContent = error.message;
      if ([400, 401, 403].includes(error.status)) {
        requestId = null;
        submittedInput = null;
        try { sessionStorage.removeItem(storageKey); } catch {}
      }
      if (!currentOrder) element('resume-request').hidden = false;
    } finally {
      creating = false;
      if (!disposed) { element('resume-request').hidden = !submittedInput || !!currentOrder; updateSelection(); }
    }
  }

  listen(element('purchase'), 'submit', event => {
    event.preventDefault();
    if (!validAmount(selectedAmount)) {
      element('message').textContent = '请输入有效的整数充值金额。';
      return;
    }
    return createOrder(checkoutConfig.recharge.id, selectedAmount);
  });
  listen(element('membership-purchase'), 'submit', event => {
    event.preventDefault();
    return createOrder(element('package').value);
  });
  listen(element('resume-request'), 'click', () => {
    if (submittedInput) return createOrder(submittedInput.packageId, submittedInput.amountYuan, submittedInput.type ?? Number(element('payment-type').value), true);
  });

  listen(element('payment-type'), 'change', () => {
    const available = checkoutConfig?.fixedAmountsCents?.[element('payment-type').value] || [];
    if (!validAmount(selectedAmount)) {
      const amount = checkoutConfig?.recharge.amountsYuan.find(value => available.includes(value * 100));
      if (amount !== undefined) { const input = amountInputs.get(amount); input.checked = true; amountSelectors.get(amount)(); }
    }
    updateSelection();
  });
  listen(element('package'), 'change', updateSelection);
  listen(element('custom-amount'), 'input', () => {
    const value = element('custom-amount').value;
    selectAmount(/^\d+$/.test(value) ? Number(value) : null, false);
  });
  for (const [id, step] of [['amount-minus', -1], ['amount-plus', 1]]) listen(element(id), 'click', () => {
    const config = checkoutConfig.recharge;
    const amount = Number.isSafeInteger(selectedAmount) ? selectedAmount : config.minYuan;
    selectAmount(Math.max(config.minYuan, Math.min(config.maxYuan, amount + step)));
  });

  async function load() {
    const account = await api('/api/account');
    currentUser = account.user;
    if (!currentUser) throw new Error('请先返回网站登录，再打开购买积分页面。');
    element('account').textContent = '积分将加入账号 ' + currentUser.username;
    const config = await api('/api/epay/config');
    checkoutConfig = config;
    element('amount-editor').hidden = !config.recharge.custom || product === 'membership';
    element('custom-amount').min = String(config.recharge.minYuan);
    element('custom-amount').max = String(config.recharge.maxYuan);
    element('amount-help').textContent = `最低 ${config.recharge.minYuan} 元，每次增减 1 元；当前单笔最高 ${config.recharge.maxYuan} 元。`;
    for (const amount of config.recharge.amountsYuan) {
      const label = document.createElement('label');
      label.className = 'amount-choice';
      amountLabels.set(amount, label);
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'epay-amount';
      input.value = String(amount);
      amountInputs.set(amount, input);
      const card = document.createElement('span');
      const price = document.createElement('strong');
      price.textContent = '¥' + amount;
      const points = document.createElement('small');
      points.textContent = amount * config.recharge.pointsPerYuan + ' 积分';
      card.append(price, points);
      label.append(input, card);
      element('amount-options').append(label);
      const select = () => {
        selectAmount(amount);
      };
      listen(input, 'change', () => { if (input.checked) select(); });
      amountSelectors.set(amount, select);
      if (selectedAmount === null) { input.checked = true; select(); }
    }
    checkoutEnabled = config.enabled;
    element('new-order').hidden = !checkoutEnabled;
    for (const pack of config.packages) element('package').add(new Option(`${pack.name} · ¥${money(pack.priceCents)}`, pack.id));
    const member = config.packages[0];
    element('membership-purchase').hidden = !config.enabled || !member || product !== 'membership';
    if (member) element('membership-benefits').textContent = `${member.membership.durationDays} 天会员 · ${member.membership.storageLimitBytes / 1000000000} GB 云空间 · ${member.points} 会员积分，随会员周期到期。付款确认后自动开通，续期顺延。`;
    if (config.enabled && config.testPackage && product !== 'membership') {
      const button = document.createElement('button');
      button.id = 'test-pay';
      button.type = 'button';
      button.className = 'secondary';
      button.textContent = '一分钱测试 · 1 测试积分';
      listen(button, 'click', async () => {
        let testing;
        try { testing = JSON.parse(sessionStorage.getItem('vfx-epay-order-test')); } catch {}
        if (!currentOrder && testing?.userId === currentUser.id && /^VFXT[a-f0-9]{32}$/.test(testing.id || '')) {
          storageKey = 'vfx-epay-order-test';
          requestId = testing.requestId;
          submittedInput = testing.submittedInput;
          remember(testing.id);
          await query();
        } else if (!currentOrder && testing?.userId === currentUser.id && /^[a-f0-9]{32}$/.test(testing.requestId || '') && testing.submittedInput) {
          storageKey = 'vfx-epay-order-test';
          requestId = testing.requestId;
          submittedInput = testing.submittedInput;
          await createOrder(submittedInput.packageId, submittedInput.amountYuan, submittedInput.type ?? Number(element('payment-type').value), true);
        } else await createOrder(config.testPackage.id);
      });
      element('test-entry').append(button);
    }
    for (const type of config.paymentTypes) element('payment-type').add(new Option(type === 1 ? '微信扫码' : '支付宝', String(type)));
    const readyType = config.paymentTypes.find(type => (config.fixedAmountsCents?.[type] || []).some(cents => product === 'membership' ? cents === member?.priceCents : config.recharge.amountsYuan.includes(cents / 100)));
    if (readyType !== undefined) element('payment-type').value = String(readyType);
    selectAmount(selectedAmount ?? config.recharge.minYuan);
    element('purchase').hidden = !config.enabled || product === 'membership';
    element('selection').hidden = !config.enabled;
    element('message').textContent = config.enabled ? '' : '收款通道正在配置，请稍后再来。';
    const returnedId = orderId;
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch {}
    if (product === 'credits' && config.testPackage && saved?.submittedInput?.packageId === config.testPackage.id) {
      try { sessionStorage.setItem('vfx-epay-order-test', JSON.stringify(saved)); sessionStorage.removeItem(storageKey); } catch {}
      if (returnedId === saved.id) storageKey = 'vfx-epay-order-test';
      else saved = null;
    }
    if (saved?.userId === currentUser.id && /^[a-f0-9]{32}$/.test(saved.requestId || '')) requestId = saved.requestId;
    if (requestId && saved.submittedInput) {
      submittedInput = saved.submittedInput;
      if (config.paymentTypes.includes(submittedInput.type)) element('payment-type').value = String(submittedInput.type);
      element('resume-request').hidden = !!saved.id;
      if (config.recharge.custom && Number.isSafeInteger(submittedInput.amountYuan)) selectAmount(submittedInput.amountYuan);
    }
    updateSelection();
    const id = returnedId || (saved?.userId === currentUser.id ? saved.id : null);
    if (/^VFXT[a-f0-9]{32}$/.test(id || '')) {
      try {
        if (sessionStorage.getItem('vfx-epay-completed-' + currentUser.id + '-' + id)) {
          if (saved?.id === id) sessionStorage.removeItem(storageKey);
          requestId = null;
          submittedInput = null;
          element('resume-request').hidden = true;
          onReset();
          updateSelection();
          return;
        }
      } catch {}
      remember(id);
      await query();
    }
  }
  const ready = load().catch(error => { if (!disposed) element('message').textContent = error.message; });
  async function dismiss() {
    if (disposed || dismissed || navigating || lastOrder?.status === 'paid' || lastOrder?.status === 'cancelled' || !currentOrder && !requestId ||
        !checkoutConfig?.officialAlipay && lastOrder?.provider !== 'alipay') return;
    dismissed = true;
    try {
      await fetch('/api/epay/dismiss', {method: 'POST', credentials: 'same-origin', keepalive: true,
        headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...(currentOrder ? {id: currentOrder} : {}), ...(requestId ? {requestId} : {})})});
    } catch { /* The durable absolute deadline still applies if this hint is lost. */ }
  }
  return {ready, dismiss, destroy() { disposed = true; clearTimers(); lifecycle.abort(); }};
}
