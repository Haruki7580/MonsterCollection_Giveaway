/* モンコレ配布ルーレット：通知をタップしたとき、サイトを開く（キャッシュや通信の横取りはしません） */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./#online';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){try{c.navigate&&c.navigate(url);}catch(_){}return c.focus();}}
    return self.clients.openWindow(url);
  }));
});
