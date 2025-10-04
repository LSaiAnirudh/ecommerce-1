// File: js/login.js
import { auth, signInWithEmailAndPassword } from "./firebase.js";

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful!");
    window.location.href = "account.html";
  } catch (error) {
    alert("Login failed: " + error.message);
  }
});
