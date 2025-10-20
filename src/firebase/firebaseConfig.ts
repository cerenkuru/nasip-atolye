// firebaseConfig.ts

// 1. Firebase Ana Fonksiyonunu İçe Aktar (Import)
import { initializeApp } from "firebase/app";
// Kullanacağınız diğer servisleri de buraya ekleyin:
import { getFirestore } from "firebase/firestore"; // Firestore için
import { getStorage } from "firebase/storage";     // Storage için
import { getAuth } from "firebase/auth";           // Authentication için
import { getAnalytics } from "firebase/analytics"; // Analitik şu an için şart değil

// 2. Firebase Konfigürasyonu (Sizin Kendi Değerleriniz)
const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
    measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

// 3. Firebase'i Başlatma
const app = initializeApp(firebaseConfig);

// 4. Kullanacağınız Servisleri Başlatma ve İhraç Etme (Export)
export const db = getFirestore(app);      // Veritabanı
export const storage = getStorage(app);   // Görsel Depolama
export const auth = getAuth(app);         // Kimlik Doğrulama (Admin Girişi için)

// İsteğe bağlı olarak:
const analytics = getAnalytics(app);
// export { analytics };
export default app;