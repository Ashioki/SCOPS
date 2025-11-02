// /SCOPS/login/login.js
import { auth } from "../firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("✅ Login berhasil!");
    window.location.href = "/SCOPS/dashboard/dashboard.html"; // pindah ke dashboard
  } catch (error) {
    alert("❌ Login gagal: " + error.message);
  }
});
