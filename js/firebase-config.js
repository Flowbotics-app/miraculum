// ============================================================
// Miraculum — Configuração Firebase
// Substitua os valores abaixo pelas credenciais do seu projeto
// Firebase Console: https://console.firebase.google.com
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyC0wv8gTguL-U-vG7Om9tSvd_xt8pFW0Lo",
  authDomain: "miraculum-6c80b.firebaseapp.com",
  projectId: "miraculum-6c80b",
  storageBucket: "miraculum-6c80b.firebasestorage.app",
  messagingSenderId: "510497797195",
  appId: "1:510497797195:web:3afef1eea8ff2972c7c9ce",
  measurementId: "G-4S21XETB0Y"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

// Escapa caracteres HTML para prevenir XSS ao inserir dados em innerHTML.
function escapeHtml(unsafe) {
  if (unsafe == null) return '';
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Habilita persistência offline (opcional — permite uso sem internet)
db.enablePersistence({ synchronizeTabs: true }).catch(err => {
  if (err.code === 'failed-precondition') {
    console.warn('Persistência offline: múltiplas abas abertas.');
  } else if (err.code === 'unimplemented') {
    console.warn('Persistência offline não suportada neste navegador.');
  }
});
