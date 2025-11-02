// === Import Firebase ===
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

// === Konfigurasi Firebase ===
const firebaseConfig = {
  apiKey: "AIzaSyB-jv01HprtDQ0vVgGWFermiKnPEXIkWBU",
  authDomain: "fuse-e9a82.firebaseapp.com",
  databaseURL: "https://fuse-e9a82-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fuse-e9a82",
  storageBucket: "fuse-e9a82.appspot.com",
  messagingSenderId: "7855201285",
  appId: "1:7855201285:web:3c731973712afef189d06c",
  measurementId: "G-W2PEJ5K61B",
};

// === Inisialisasi Firebase ===
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// === Elemen tombol manual ===
const manualButtons = {
  WaterPump: document.getElementById("drain"),
  EM4Pump: document.getElementById("fill"),
  Cooler: document.getElementById("phDown"),
  ServoAir: document.getElementById("phUp"),
  MixingDC: document.getElementById("stirrer"),
};

// === Saat tombol ditekan ===
for (const [key, btn] of Object.entries(manualButtons)) {
  btn.addEventListener("click", () => {
    const state = !btn.classList.contains("active");
    btn.classList.toggle("active");
    btn.querySelector(".state").textContent = state ? "ON" : "OFF";

    // Kirim status ke Firebase
    set(ref(db, "Relay/" + key), state);
  });
}

// === Pantau status realtime dari Firebase ===
for (const [key, btn] of Object.entries(manualButtons)) {
  const relayRef = ref(db, "Relay/" + key);
  onValue(relayRef, (snapshot) => {
    const isOn = snapshot.val();
    if (isOn) {
      btn.classList.add("active");
      btn.querySelector(".state").textContent = "ON";
    } else {
      btn.classList.remove("active");
      btn.querySelector(".state").textContent = "OFF";
    }
  });
}

// === Pantau Online/Offline ESP ===
const deviceStatus = document.getElementById("deviceStatus");
const systemStatus = document.getElementById("systemStatus");
const statusRef = ref(db, "DeviceStatus/Online");

onValue(statusRef, (snapshot) => {
  const online = snapshot.val();
  if (online) {
    setOnline();
  } else {
    setOffline();
  }
});

function setOnline() {
  deviceStatus.textContent = "Online";
  systemStatus.textContent = "Online";
  deviceStatus.classList.add("online");
  systemStatus.classList.add("online");
  deviceStatus.classList.remove("offline");
  systemStatus.classList.remove("offline");
}

function setOffline() {
  deviceStatus.textContent = "Offline";
  systemStatus.textContent = "Offline";
  deviceStatus.classList.add("offline");
  systemStatus.classList.add("offline");
  deviceStatus.classList.remove("online");
  systemStatus.classList.remove("online");
}
