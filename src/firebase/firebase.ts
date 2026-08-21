import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAnzF5kAwmCip5rX8tb0t6DTqheMGmwRwA",
  authDomain: "weatherhub-6d436.firebaseapp.com",
  projectId: "weatherhub-6d436",
  storageBucket: "weatherhub-6d436.firebasestorage.app",
  messagingSenderId: "148416206657",
  appId: "1:148416206657:web:9435132d6cc8daf0a3b3c0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);