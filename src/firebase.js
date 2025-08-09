// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // OPTIONAL: photo upload එකට

const firebaseConfig = {
  apiKey: "AIzaSyBTLUV010_A5SAtGFzD4qIcVAhlpHJ_h6Q",
  authDomain: "stpworld-srilanka.firebaseapp.com",
  projectId: "stpworld-srilanka",
  storageBucket: "stpworld-srilanka.appspot.com", // ✅ NOTE: use *.appspot.com not *.firebasestorage.app
  messagingSenderId: "71579371242",
  appId: "1:71579371242:web:41c82b0a0f2f5dd63e3993"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app); // OPTIONAL: only if you need storage

export { auth, db, storage }; // ✅ export all as needed