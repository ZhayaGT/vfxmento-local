export function announcementKey(userId,item,now=new Date()){
 const day=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 let hash=2166136261;for(const char of String(item.updatedAt??'')+'\n'+item.title+'\n'+item.body)hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
 return 'vfx-site-announcement-dismissed:'+encodeURIComponent(userId||'guest')+':'+day+':'+hash.toString(16);
}
export function normalizePublicAnnouncement(value){return value&&typeof value.title==='string'&&value.title.trim()&&typeof value.body==='string'&&value.body.trim()?{title:value.title.slice(0,100),body:value.body.slice(0,2000),updatedAt:value.updatedAt??null}:null;}

export function mountHeaderAnnouncement(document,entry){
 let header=document.querySelector('.topbar.site-header, .canvas-header, .page-header, body > header:not(:has(h1))');
 if(!header){
  header=document.createElement('header');header.className='site-announcement-fallback-header';
  const home=document.createElement('a');home.href='/';home.textContent='特效导师';home.className='site-announcement-home';header.append(home);document.body.prepend(header);
 }
 header.classList.add('site-announcement-header');
 const account=header.querySelector(':scope > .account-bar, :scope > .topbar-actions');
 header.insertBefore(entry,account);return header;
}

async function initialize(){
 if(window.top!==window||location.protocol==='file:'||/^\/crash-challenge(?:\/|$)/i.test(decodeURIComponent(location.pathname))||document.getElementById('site-announcement')||document.getElementById('announcement-bar'))return;
 const entry=document.createElement('aside');entry.id='site-announcement';entry.hidden=true;entry.className='header-notice';entry.setAttribute('aria-label','网站公告');
 entry.innerHTML='<span class="site-announcement-badge header-notice-badge">公告</span><a href="/announcements.html" class="site-announcement-open announcement-copy" target="_blank" rel="noopener noreferrer"><strong class="site-announcement-title"></strong><span class="site-announcement-body"></span></a><button type="button" class="site-announcement-dismiss" aria-label="今日关闭此公告" title="今日关闭此公告">×</button>';
 mountHeaderAnnouncement(document,entry);
 const trigger=entry.querySelector('.site-announcement-open'),title=entry.querySelector('.site-announcement-title'),body=entry.querySelector('.site-announcement-body'),memory=new Set();let item=null,userId='guest',key=null,sequence=0,lastRefresh=0;
 const render=()=>{key=item?announcementKey(userId,item):null;let dismissed=memory.has(key);try{dismissed||=localStorage.getItem(key)==='1';}catch{}
  entry.hidden=!item||dismissed;if(entry.hidden)return;title.textContent=item.title;body.textContent=item.body;trigger.title=item.title;trigger.setAttribute('aria-label','查看公告：'+item.title);
 };
 async function refresh(){const current=++sequence;lastRefresh=Date.now();try{
  const [notice,account]=await Promise.allSettled([fetch('/api/announcement',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(10000)}).then(async response=>{if(!response.ok)throw Error('announcement unavailable');return response.json();}),fetch('/api/account',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(10000)}).then(async response=>response.ok?response.json():null)]);
  if(current!==sequence||notice.status!=='fulfilled')return;item=normalizePublicAnnouncement(notice.value.announcement);userId=account.status==='fulfilled'?account.value?.user?.id||'guest':'guest';document.documentElement.dataset.sharedAnnouncement='true';render();
 }catch{}}
 entry.querySelector('.site-announcement-dismiss').addEventListener('click',()=>{if(!key)return;memory.add(key);try{localStorage.setItem(key,'1');}catch{}render();});
 window.addEventListener('storage',event=>{if(event.key===key)render();else if(event.key==='vfx-account-change')void refresh();});
 window.addEventListener('vfx-account-change',()=>void refresh());
 const onReturn=()=>{if(document.visibilityState==='visible'&&Date.now()-lastRefresh>30000)void refresh();else render();};window.addEventListener('focus',onReturn);document.addEventListener('visibilitychange',onReturn);
 await refresh();
}
if(typeof window!=='undefined'&&typeof document!=='undefined')void initialize();
