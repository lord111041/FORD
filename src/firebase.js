import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDsy7yMO3UZmvBNwbatCIKpac_ASbvlYrs",
  authDomain: "ford11-41ad6.firebaseapp.com",
  projectId: "ford11-41ad6",
  storageBucket: "ford11-41ad6.firebasestorage.app",
  messagingSenderId: "926498964195",
  appId: "1:926498964195:web:2f25eab83fd9fde1ac7bd6",
  measurementId: "G-98S6V3JVFT"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
