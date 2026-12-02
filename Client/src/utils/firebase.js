import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "projects-bbdba.firebaseapp.com",
  projectId: "projects-bbdba",
  storageBucket: "projects-bbdba.firebasestorage.app",
  messagingSenderId: "435899266668",
  appId: "1:435899266668:web:8fc41ced72a01f9077ca49"
};




// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}

