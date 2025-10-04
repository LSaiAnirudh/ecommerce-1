// File: js/index.js
import {
  auth,
  onAuthStateChanged,
  db,
  collection,
  getDocs,
  storeUserIfNew // assumed available in firebase.js
} from "./firebase.js";

// ✅ Login/Logout Toggle Logic
onAuthStateChanged(auth, async (user) => {
  const accountBtn = document.querySelector("#account-btn");
  if (!accountBtn) return;

  if (user) {
    await storeUserIfNew(user); // Optional: store user details in Firestore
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

// ✅ Load Products from Firestore
const productContainer = document.getElementById("product-list");

async function loadProducts() {
  if (!productContainer) return;

  const querySnapshot = await getDocs(collection(db, "products"));
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  querySnapshot.forEach((doc) => {
    const product = doc.data();
    const id = doc.id;

    const isWishlisted = wishlist.find(item => item.id === id);
    const heart = isWishlisted ? "❤️" : "🤍";

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.images?.[0]}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <div class="product-actions">
        <button onclick="location.href='product.html?id=${id}'">View</button>
        <button
          class="wishlist-btn"
          data-id="${id}"
          data-name="${product.name}"
          data-price="${product.price}"
          data-image="${product.images?.[0]}"
        >${heart}</button>
      </div>
    `;

    productContainer.appendChild(card);
  });

  setupWishlistListeners();
}

function setupWishlistListeners() {
  const buttons = document.querySelectorAll(".wishlist-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      const image = btn.dataset.image;

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      const exists = wishlist.find((item) => item.id === id);
      if (exists) {
        wishlist = wishlist.filter((item) => item.id !== id);
        btn.textContent = "🤍";
      } else {
        wishlist.push({ id, name, price, image });
        btn.textContent = "❤️";
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    });
  });
}

loadProducts();
