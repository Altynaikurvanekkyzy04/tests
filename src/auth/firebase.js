import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCobpp5InglWI-q9WRmXTx0c2If5ZRwez0",
  authDomain: "login-8ea0d.firebaseapp.com",
  projectId: "login-8ea0d",
  storageBucket: "login-8ea0d.firebasestorage.app",
  messagingSenderId: "1024219579126",
  appId: "1:1024219579126:web:e9b30b4541c8241711a2d7",
  measurementId: "G-FBRN9Y4RFC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
