// ============================================================
// Miraculum — Configuração Firebase
// Substitua os valores abaixo pelas credenciais do seu projeto
// Firebase Console: https://console.firebase.google.com
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyAEKVTiciIdbEKiM_rmbNBHxoXRg1DKkJI",
  authDomain: "miraculumteste-8c675.firebaseapp.com",
  projectId: "miraculumteste-8c675",
  storageBucket: "miraculumteste-8c675.firebasestorage.app",
  messagingSenderId: "311453953785",
  appId: "1:311453953785:web:57a76ca8e8dbb7b586bc28"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

// Habilita persistência offline (opcional — permite uso sem internet)
db.enablePersistence({ synchronizeTabs: true }).catch(err => {
  if (err.code === 'failed-precondition') {
    console.warn('Persistência offline: múltiplas abas abertas.');
  } else if (err.code === 'unimplemented') {
    console.warn('Persistência offline não suportada neste navegador.');
  }
});
