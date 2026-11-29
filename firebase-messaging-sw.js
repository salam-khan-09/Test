importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyDjo3cUH8mtXmlGnGCFHL1ZBA2xEC7pKn0",
  authDomain: "ah-habib-bd.firebaseapp.com",
  projectId: "ah-habib-bd",
  storageBucket: "ah-habib-bd.firebasestorage.app",
  messagingSenderId: "722799872183",
  appId: "1:722799872183:web:2aee5a5c86f6f59589e532",
  measurementId: "G-QZJXD9RLKN"
});
// ব্যাকগ্রাউন্ডে notification পেলোড ব্রাউজার নিজেই দেখায়
firebase.messaging();
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('/')); });
