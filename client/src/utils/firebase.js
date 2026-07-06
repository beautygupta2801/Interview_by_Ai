
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewai-b965f.firebaseapp.com",
  projectId: "interviewai-b965f",
  storageBucket: "interviewai-b965f.firebasestorage.app",
  messagingSenderId: "169479805363",
  appId: "1:169479805363:web:82d06bb9c2024984e353c6"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}