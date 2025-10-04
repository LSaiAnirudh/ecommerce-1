// File: js/wishlist.js
import { auth, onAuthStateChanged } from "./firebase.js";

// Handle account button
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

// Load wishlist from localStorage
const wishlistContainer = document.getElementById("wishlist-list");

function loadWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  wishlist.forEach((item) => {
    wishlistContainer.innerHTML += `
      <div class="product-card">
        <img src="${item.image}" alt="${item.name}" />
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="location.href='product.html?id=${item.id}'">View</button>
      </div>
    `;
  });
}

loadWishlist();
