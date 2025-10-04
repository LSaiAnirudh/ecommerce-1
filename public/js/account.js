// File: js/account.js
import {
  auth,
  onAuthStateChanged,
  signOut,
  db,
  doc,
  getDoc
} from "./firebase.js";

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const nameEl = document.getElementById("user-name");
  const emailEl = document.getElementById("user-email");
  const phoneEl = document.getElementById("user-phone");

  // Basic info from Auth
  emailEl.textContent = user.email || "N/A";

  try {
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      nameEl.textContent = data.name || "N/A";
      phoneEl.textContent = data.phone || "Not provided";
    } else {
      nameEl.textContent = "N/A";
      phoneEl.textContent = "Not provided";
    }
  } catch (error) {
    console.error("Error fetching user profile:", error);
    nameEl.textContent = "Error loading name";
    phoneEl.textContent = "Error loading phone";
  }
});

// Handle logout
document.getElementById("logout-btn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});
