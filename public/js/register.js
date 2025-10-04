// File: js/register.js
import {
  auth,
  db,
  createUserWithEmailAndPassword,
  setDoc,
  doc
} from "./firebase.js";

document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("username").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Save user info to Firestore
    await setDoc(doc(db, "users", uid), {
      name,
      phone,
      email,
      createdAt: new Date()
    });

    alert("Registered successfully!");
    window.location.href = "account.html";
  } catch (error) {
    alert("Error: " + error.message);
  }
});
