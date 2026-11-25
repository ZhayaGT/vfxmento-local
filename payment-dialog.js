import {mountCheckout} from './epay.js';

let active = null;

export async function openPaymentDialog({product = 'credits', orderId = null} = {}) {
  if (active?.dialog.open && active.product === product && !orderId) {
    active.dialog.focus();
    return;
  }
  active?.close(false);
  if (!document.querySelector('link[data-payment-style]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = '/epay.css';
    style.dataset.paymentStyle = 'true';
    document.head.append(style);
  }
  const returnFocus = document.activeElement;
  const lifecycle = new AbortController();
  const dialog = document.createElement('dialog');
  dialog.className = 'payment-dialog';
  dialog.setAttribute('aria-labelledby', 'payment-dialog-title');
  dialog.innerHTML = '<header class="payment-dialog-head"><h2 id="payment-dialog-title"></h2><button type="button" aria-label="关闭购买窗口"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header><div class="payment-checkout"><p role="status">正在读取付款信息…</p></div>';
  dialog.querySelector('h2').textContent = product === 'membership' ? '会员购买与续期' : '积分充值';
  const record = {dialog, product, controller: null, close};
  function clearReturnEntry() {
    const url = new URL(location.href);
    if (!url.searchParams.has('payment')) return;
    url.searchParams.delete('payment');
    url.searchParams.delete('payId');
    history.replaceState(null, '', url);
  }
  function close(restore = true) {
    void record.controller?.dismiss();
    lifecycle.abort();
    record.controller?.destroy();
    if (active === record) active = null;
    dialog.remove();
    clearReturnEntry();
    if (restore) {
      const target = returnFocus?.isConnected ? returnFocus : document.getElementById('account-open');
      target?.focus({preventScroll: true});
    }
  }
  active = record;
  window.addEventListener('vfx-account-change', () => close(), {signal: lifecycle.signal});
  window.addEventListener('storage', event => { if (event.key === 'vfx-account-change') close(); }, {signal: lifecycle.signal});
  dialog.querySelector('button').addEventListener('click', () => close());
  dialog.addEventListener('cancel', event => {event.preventDefault(); close();});
  document.body.append(dialog);
  dialog.showModal();
  try {
    const response = await fetch('/epay.html', {credentials: 'same-origin', cache: 'no-store'});
    if (!response.ok) throw new Error('付款界面暂不可用，请稍后重试。');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const content = page.querySelector('#checkout-content');
    const account = page.querySelector('#account');
    if (!content || !account) throw new Error('请先登录账号后再购买。');
    if (active !== record) return;
    const root = dialog.querySelector('.payment-checkout');
    root.replaceChildren(account, content);
    record.controller = mountCheckout(root, {
      product, orderId, onReturn: close, onReset: clearReturnEntry,
      onPaid: detail => {
        clearReturnEntry();
        window.dispatchEvent(new CustomEvent('vfx-payment-complete', {detail}));
      },
      onNavigate: (url, order) => {
        const entry = new URL('/?view=account&section=credits', location.origin);
        entry.searchParams.set('payment', order.product);
        entry.searchParams.set('payId', order.orderId);
        history.replaceState(null, '', entry);
        location.assign(url);
      }
    });
    await record.controller.ready;
  } catch (error) {
    if (active === record) dialog.querySelector('.payment-checkout').textContent = error.message;
  }
}
