importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Complete Firebase configuration for KundaOne (kundaone-6c532)
firebase.initializeApp({
  apiKey: "AIzaSyD8Iaz4XcIOJ630yFtEEBHKcsBo5Rnknok",
  authDomain: "kundaone-6c532.firebaseapp.com",
  databaseURL: "https://kundaone-6c532-default-rtdb.firebaseio.com",
  projectId: "kundaone-6c532",
  storageBucket: "kundaone-6c532.firebasestorage.app",
  messagingSenderId: "850683101658",
  appId: "1:850683101658:web:584be406946ed8e59ec0e3",
  measurementId: "G-MYM8CQ536S"
});

const messaging = firebase.messaging();

// Handle background push notifications
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message:', payload);

  const notificationTitle = payload.notification?.title || payload.data?.title || 'KundaOne';
  const notificationOptions = {
    body: payload.notification?.body || payload.data?.body || 'New update from KundaOne',
    icon: payload.notification?.icon || '/icon-192.png',
    badge: '/icon-192.png',
    data: {
      url: payload.fcmOptions?.link || payload.data?.url || '/'
    }
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click event
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          if (client.url !== targetUrl) {
            client.navigate(targetUrl);
          }
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
