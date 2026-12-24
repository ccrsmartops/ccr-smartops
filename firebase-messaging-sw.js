importScripts("https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js", "config.js");
firebase.initializeApp(self.FIREBASE_CONFIG);
firebase.messaging(); // tự hiện thông báo khi app đóng
