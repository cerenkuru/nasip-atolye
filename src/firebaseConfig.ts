// firebaseConfig.ts

// 1. Firebase Ana Fonksiyonunu İçe Aktar (Import)
import { initializeApp } from "firebase/app";
// Kullanacağınız diğer servisleri de buraya ekleyin:
import { getFirestore } from "firebase/firestore"; // Firestore için
import { getStorage } from "firebase/storage";     // Storage için
import { getAuth } from "firebase/auth";           // Authentication için
// import { getAnalytics } from "firebase/analytics"; // Analitik şu an için şart değil

// 2. Firebase Konfigürasyonu (Sizin Kendi Değerleriniz)
const firebaseConfig = {
    apiKey: "AIzaSyCsCzmphPvPaK_qLWNizj-EfOsuKe96FIM",
    authDomain: "nasip-atolye.firebaseapp.com",
    projectId: "nasip-atolye",
    storageBucket: "nasip-atolye.firebasestorage.app",
    messagingSenderId: "57924194815",
    appId: "1:57924194815:web:67ae130c75cd91156597ca",
    measurementId: "G-Y66QV18TR9"
};

// 3. Firebase'i Başlatma
const app = initializeApp(firebaseConfig);

// 4. Kullanacağınız Servisleri Başlatma ve İhraç Etme (Export)
export const db = getFirestore(app);      // Veritabanı
export const storage = getStorage(app);   // Görsel Depolama
export const auth = getAuth(app);         // Kimlik Doğrulama (Admin Girişi için)

// İsteğe bağlı olarak:
// const analytics = getAnalytics(app);
// export { analytics };
export default app;