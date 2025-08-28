// src/auth.js
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { app } from "./firebase";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const ALLOWED_EMAIL = "christianpaulbaron@gmail.com"; // 👈 put YOUR Gmail here

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Restrict only your Gmail
    if (user.email !== ALLOWED_EMAIL) {
      await signOut(auth);
      throw new Error("❌ Unauthorized: Only your Gmail can access.");
    }

    return user;
  } catch (error) {
    console.error("Login failed:", error.message);
    throw error;
  }
};

export const logout = () => signOut(auth);

export { auth };
