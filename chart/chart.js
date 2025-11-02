// === Import Firebase ===
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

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

// === Utility Buat Chart ===
function buatChart(ctx, label, warna) {
  return new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label,
          data: [],
          borderColor: warna,
          backgroundColor: warna + "33",
          borderWidth: 2,
          tension: 0.3,
          fill: true,
          pointRadius: 0,
        },
      ],
    },
    options: {
      animation: false,
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: "#007aff" } } },
      scales: {
        x: { ticks: { color: "#007aff" } },
        y: { ticks: { color: "#007aff" } },
      },
    },
  });
}

// === Inisialisasi Semua Chart ===
const phChart = buatChart(document.getElementById("phChart"), "pH", "#00eaff");
const tempChart = buatChart(document.getElementById("tempChart"), "Suhu (°C)", "#0084ff");
const gasChart = buatChart(document.getElementById("gasChart"), "Gas (PPM)", "#ff4f4f");
const doChart = buatChart(document.getElementById("doChart"), "Berat (Kg)", "#00ff88");
const soilChart = buatChart(document.getElementById("soilChart"), "Tanah (%)", "#ffb700");

// === Fungsi Update Chart ===
function updateChart(chart, value) {
  const waktu = new Date().toLocaleTimeString("id-ID", { hour12: false });
  chart.data.labels.push(waktu);
  chart.data.datasets[0].data.push(value);

  // Batasi titik data maksimal
  if (chart.data.labels.length > 30) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }

  chart.update("none"); // tanpa animasi
}

// === Ambil Data Realtime dari Firebase ===
let pertama = true;
const loadingEl = document.getElementById("loading");

onValue(ref(db, "Sensor"), (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  if (pertama) {
    loadingEl.style.display = "none";
    pertama = false;
  }

  console.log("🔥 Data dari Firebase:", data);

  if (data.pH !== undefined) updateChart(phChart, parseFloat(data.pH));
  if (data.Temperature !== undefined) updateChart(tempChart, parseFloat(data.Temperature));
  if (data.Gas_CH4 !== undefined) updateChart(gasChart, parseFloat(data.Gas_CH4));
  if (data.DO !== undefined) updateChart(doChart, parseFloat(data.DO));
  if (data.Soil !== undefined) updateChart(soilChart, parseFloat(data.Soil));
});
