// File: admin/js/admin-reviews.js
import {
  db,
  collection,
  getDocs,
  deleteDoc,
  doc
} from "../../js/firebase.js";

const reviewList = document.getElementById("review-list");

async function loadReviews() {
  const snapshot = await getDocs(collection(db, "reviews"));
  reviewList.innerHTML = "";

  snapshot.forEach((docSnap) => {
    const review = docSnap.data();
    const id = docSnap.id;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${review.user || "Anonymous"}</td>
      <td>${review.product || "Unknown"}</td>
      <td>${"⭐".repeat(review.rating || 0)}</td>
      <td>${review.comment || ""}</td>
      <td><button class="btn-remove small" data-id="${id}">Delete</button></td>
    `;

    reviewList.appendChild(row);
  });

  attachDeleteHandlers();
}

function attachDeleteHandlers() {
  const deleteButtons = document.querySelectorAll(".btn-remove");
  deleteButtons.forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      if (confirm("Are you sure you want to delete this review?")) {
        await deleteDoc(doc(db, "reviews", id));
        loadReviews(); // Refresh list
      }
    });
  });
}

loadReviews();
