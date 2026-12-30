importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyBA4Z1FEmmJ1aU8NS1bgfau9QPPCvKPs5g",authDomain:"el-ela-app.firebaseapp.com",projectId:"el-ela-app",storageBucket:"el-ela-app.firebasestorage.app",messagingSenderId:"910963975713",appId:"1:910963975713:web:1995ef6e6b48ae5d57e560"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(p=>{
 const d=p.data||{};
 self.registration.showNotification('الْعِيلَة 🛵',{
  body:d.body||'كابتن العيلة استلم طلبك دوس تمام واتواصل معاه',
  icon:'ela-icon.png',
  data:{orderId:d.orderId||''}
 });
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const url='/?accepted='+(e.notification.data.orderId||'');
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  for(const c of cs){if('focus' in c){c.navigate(url);return c.focus();}}
  return clients.openWindow(url);
 }));
});
