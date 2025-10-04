// File: js/checkout.js
import {
  auth,
  onAuthStateChanged,
  db,
  collection,
  addDoc
} from "./firebase.js";

let currentUser = null;

// Check login status
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    alert("Please log in to continue checkout.");
    window.location.href = "login.html";
  }
});

// Load cart preview
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartPreview = document.getElementById("cart-preview");
const totalAmountEl = document.getElementById("total-amount");

let total = 0;
cartPreview.innerHTML = "";

cart.forEach(item => {
  const li = document.createElement("li");
  li.textContent = `${item.name} x ${item.qty} - ₹${item.price * item.qty}`;
  cartPreview.appendChild(li);
  total += item.price * item.qty;
});

totalAmountEl.textContent = total;

// Handle checkout form
const form = document.getElementById("checkout-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!currentUser) {
    alert("Please log in before placing an order.");
    window.location.href = "login.html";
    return;
  }

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = `${document.getElementById("address").value}, ${document.getElementById("city").value} - ${document.getElementById("zip").value}`;

  try {
    await addDoc(collection(db, "orders"), {
      userId: currentUser.uid,
      userEmail: currentUser.email,
      name,
      phone,
      address,
      cart,
      total,
      status: "Pending",
      createdAt: new Date()
    });

    localStorage.removeItem("cart");
    window.location.href = "thankyou.html";
  } catch (err) {
    console.error(err);
    alert("Something went wrong while placing your order.");
  }
});
