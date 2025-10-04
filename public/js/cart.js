// File: js/cart.js
import { auth, onAuthStateChanged } from "./firebase.js";

// Handle Account Button
onAuthStateChanged(auth, (user) => {
  const accountBtn = document.getElementById("account-btn");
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

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    const itemTotal = item.qty * item.price;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-card";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <p>₹${item.price} × ${item.qty} = ₹${itemTotal}</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.innerHTML = `<h3>Total: ₹${total}</h3>`;

  setupRemove();
}

function setupRemove() {
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = parseInt(btn.dataset.index);
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

renderCart();
