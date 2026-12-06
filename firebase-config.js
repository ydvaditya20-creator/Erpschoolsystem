
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBElSlQCCJ-F-pWZjF5K06ROUITDe5Roqk",
    authDomain: "login-17d67.firebaseapp.com",
    databaseURL: "https://login-17d67-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "login-17d67",
    storageBucket: "login-17d67.firebasestorage.app",
    messagingSenderId: "805328842530",
    appId: "1:805328842530:web:ed6182cd8eb4a4b605bf7b",
    measurementId: "G-DLKZLCP1R9"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
