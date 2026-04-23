 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
 import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
 import { getFirestore } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
 
  const firebaseConfig = {
    apiKey: "AIzaSyAmDSzMzQuUazVmjLPb4czh0xF0Kx973P0",
    authDomain: "smart-city-83bd6.firebaseapp.com",
    projectId: "smart-city-83bd6",
    storageBucket: "smart-city-83bd6.firebasestorage.app",
    messagingSenderId: "926198201470",
    appId: "1:926198201470:web:c79e5c0939d5ce216e2c2f"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  export { app, auth, db }