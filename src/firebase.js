// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDzSdmw3CwLI2f_fc3Shth4zgKGgyEyXWA",
  authDomain: "auth-bmi-project.firebaseapp.com",
  projectId: "auth-bmi-project",
  storageBucket: "auth-bmi-project.firebasestorage.app",
  messagingSenderId: "437683237019",
  appId: "1:437683237019:web:38703630c30a1ff14d963e"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Auth
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ✅ Login & Logout helpers
const loginWithGoogle = () => signInWithPopup(auth, provider);
const logout = () => signOut(auth);

// ✅ Export what you need
export { auth, loginWithGoogle, logout };
