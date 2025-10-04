// File: admin/js/admin-login.js

const form = document.getElementById("admin-login-form");
const errorMsg = document.getElementById("admin-login-error");

const ADMIN_EMAIL = "admin@ryujin.com";
const ADMIN_PASSWORD = "admin123"; // Stronger passwords recommended

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value.trim();

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    errorMsg.textContent = "Invalid admin credentials.";
  }
});
