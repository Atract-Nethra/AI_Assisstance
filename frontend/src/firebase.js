
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD8VFxw-j5r4CWvWUJLEjsVXzrZEfyHrmU",
  authDomain: "ai-recruitment-app-414d1.firebaseapp.com",
  projectId: "ai-recruitment-app-414d1",
  storageBucket: "ai-recruitment-app-414d1.firebasestorage.app",
  appId: "1:481307599006:web:b2e5293a13251a7a3edb8f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
