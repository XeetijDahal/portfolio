import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const app = getApps()[0] || initializeApp({
  apiKey: "AIzaSyDPWENuRR2f6Fh06Vcwmf3jDurpvcsRUpw",
  authDomain: "portfolio-d7e6b.firebaseapp.com",
  projectId: "portfolio-d7e6b",
  storageBucket: "portfolio-d7e6b.firebasestorage.app",
  messagingSenderId: "484225450678",
  appId: "1:484225450678:web:53be1d458c5ead9d225c17",
});

export const db = getFirestore(app);
