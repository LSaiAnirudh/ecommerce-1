// File: js/feedback.js
import {
  auth,
  onAuthStateChanged,
  db,
  collection,
  addDoc,
  serverTimestamp
} from "./firebase.js";

// Account toggle
onAuthStateChanged(auth, (user) => {
  const accountBtn = document.querySelector("#account-btn");
  if (!accountBtn) return;

  if (user) {
    accountBtn.textContent = "Logout";
    accountBtn.onclick = async () => {
      await auth.signOut();
      window.location.reload();
    };
  } else {
    accountBtn.textContent = "Account";
    accountBtn.onclick = () => {
      window.location.href = "login.html";
    };
  }
});

// Handle feedback form
document.getElementById("feedback-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  try {
    await addDoc(collection(db, "reviews"), {
      name,
      message,
      timestamp: serverTimestamp()
    });

    document.getElementById("feedback-status").textContent = "Thanks for your feedback!";
    document.getElementById("feedback-form").reset();
  } catch (error) {
    alert("Error submitting feedback: " + error.message);
  }
});

