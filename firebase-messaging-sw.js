// iPhone yêu cầu mỗi lần nhận đẩy đều phải hiện thông báo.
// Khi app đang mở, Firebase không tự hiện nên ta hiện ở đây.
self.addEventListener("push", e => e.waitUntil((async () => {
  const list = await clients.matchAll({ type: "window", includeUncontrolled: true });
  if (!list.some(c => c.visibilityState === "visible")) return; // app đóng: Firebase tự hiện
  const n = e.data?.json().notification;
  if (n) await self.registration.showNotification(n.title, { body: n.body, tag: "ccr-mo" });
})()));
self.addEventListener("notificationclick", e => { if (e.notification.tag === "ccr-mo") e.notification.close(); });
self.addEventListener("install", () => self.skipWaiting());

importScripts("https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js", "config.js");
firebase.initializeApp(self.FIREBASE_CONFIG);
firebase.messaging(); // tự hiện thông báo khi app đóng
