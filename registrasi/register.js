// /SCOPS/registrasi/register.js
import { auth } from "../firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value.trim();

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("✅ Akun berhasil dibuat!");
    window.location.href = "/SCOPS/login/login.html";
  } catch (error) {
    alert("❌ Gagal membuat akun: " + error.message);
  }
});
