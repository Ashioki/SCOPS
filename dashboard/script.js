// /SCOPS/dashboard/script.js
// type="module" required in dashboard.html

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

// ===== CONFIG FIREBASE =====
// Pastikan databaseURL sama dengan yang dipakai di ESP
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

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// helper short-hand
const $ = id => document.getElementById(id);

// Waktu + greeting
function updateTimeAndGreeting() {
  const now = new Date();
  const hours = now.getHours();
  $("time-now").textContent = now.toLocaleTimeString("id-ID", { hour12: false });

  let greetText = "Hello!";
  if (hours >= 5 && hours < 12) greetText = "Good Morning! ☀️";
  else if (hours >= 12 && hours < 15) greetText = "Good Afternoon! 🌤️";
  else if (hours >= 15 && hours < 18) greetText = "Good Evening! 🌇";
  else greetText = "Good Night! 🌙";

  $("greet").textContent = greetText;
}
setInterval(updateTimeAndGreeting, 1000);
updateTimeAndGreeting();

// show connection state
function setConnectionUI(isOnline) {
  const el = $("connection-status");
  if (isOnline) {
    el.textContent = "🟢 Connected";
    el.style.color = "green";
  } else {
    el.textContent = "🔴 Disconnected";
    el.style.color = "red";
  }
}

// Watch device online boolean
try {
  const statusRef = ref(db, "DeviceStatus/Online");
  onValue(statusRef, snapshot => {
    const status = snapshot.val();
    if (status === true) setConnectionUI(true);
    else if (status === false) setConnectionUI(false);
    else setConnectionUI(false); // default jika node belum ada
  });
} catch (err) {
  console.error("Error subscribe DeviceStatus:", err);
  setConnectionUI(false);
}

// Watch sensor node realtime
try {
  const sensorRef = ref(db, "Sensor");
  onValue(sensorRef, snap => {
    const d = snap.val();
    console.log("Firebase Sensor update:", d);
    if (!d) return;

    $("temp-value").innerHTML = `${parseFloat(d.Temperature ?? 0).toFixed(1)}<span class="unit">°C</span>`;
    $("gas-value").innerHTML = `${parseFloat(d.Gas_CH4 ?? 0).toFixed(0)}<span class="unit">PPM</span>`;
    $("ph-value").innerHTML = `${parseFloat(d.pH ?? 7).toFixed(2)}<span class="unit">pH</span>`;
    $("do-value").innerHTML = `${parseFloat(d.DO ?? 0).toFixed(1)}<span class="unit">mg/L</span>`;
    $("level-value").innerHTML = `${parseFloat(d.Soil ?? 0).toFixed(1)}<span class="unit">%</span>`;

    $("lastUpdate").textContent = new Date().toLocaleTimeString("id-ID");
  });
} catch (err) {
  console.error("Error subscribe Sensor:", err);
}

// Optional: browser fetch ESP local endpoint and push to Firebase (only if ESP serves /data and you want browser to forward)
const espIP = (location.hostname === "127.0.0.1" || location.hostname === "localhost") ? "192.168.4.1" : location.hostname;
const endpoint = `http://${espIP}/data`;
async function fetchESPAndPush() {
  try {
    const res = await fetch(endpoint, { cache: "no-store", mode: "cors" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    // push to firebase (overwrites Sensor node)
    await set(ref(db, "Sensor"), {
      Gas_CH4: data.gas ?? 0,
      Soil: data.soil ?? 0,
      Temperature: data.temperature ?? 0,
      pH: data.ph ?? 7,
      DO: data.do ?? 0
    });
  } catch (err) {
    // ignore if ESP not reachable
    // console.warn("Tidak dapat ambil data ESP:", err.message);
  }
}
// Aktifkan line berikut hanya jika kamu memakai browser untuk meneruskan data dari ESP ke Firebase.
// setInterval(fetchESPAndPush, 5000);

console.log("Firebase frontend initialized for project:", firebaseConfig.projectId);
