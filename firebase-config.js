// /SCOPS/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB-jv01HprtDQ0vVgGWFermiKnPEXIkWBU",
  authDomain: "fuse-e9a82.firebaseapp.com",
  databaseURL: "https://fuse-e9a82-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fuse-e9a82",
  storageBucket: "fuse-e9a82.firebasestorage.app",
  messagingSenderId: "7855201285",
  appId: "1:7855201285:web:3c731973712afef189d06c",
  measurementId: "G-W2PEJ5K61B",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
