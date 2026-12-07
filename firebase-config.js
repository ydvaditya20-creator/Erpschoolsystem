import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBElSlQCCJ-F-pWZjF5K06ROUITDe5Roqk",
  authDomain: "login-17d67.firebaseapp.com",
  databaseURL: "https://login-17d67-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "login-17d67",
  storageBucket: "login-17d67.firebasestorage.app",
  messagingSenderId: "805328842530",
  appId: "1:805328842530:web:ed6182cb8eb4a4b605bf7b",
  measurementId: "G-DLKZLCP1R9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

await setPersistence(auth, browserSessionPersistence);

export { app, auth, db };
