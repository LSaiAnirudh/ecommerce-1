// File: js/product.js
import {
  db,
  doc,
  getDoc,
  auth,
  onAuthStateChanged
} from "./firebase.js";

let productId = new URLSearchParams(window.location.search).get("id");
let selectedProduct = null;
let quantity = 1;

// Handle account button
onAuthStateChanged(auth, (user) => {
  const btn = document.getElementById("account-btn");
  if (!btn) return;

  if (user) {
    btn.textContent = "Logout";
    btn.onclick = async () => {
      await auth.signOut();
      window.location.reload();
    };
  } else {
    btn.textContent = "Account";
    btn.onclick = () => window.location.href = "login.html";
  }
});

async function loadProduct() {
  if (!productId) return;

  const snap = await getDoc(doc(db, "products", productId));
  if (!snap.exists()) {
    alert("Product not found!");
    return;
  }

  selectedProduct = snap.data();

  // Fill product info
  document.getElementById("product-name").textContent = selectedProduct.name;
  document.getElementById("product-price").textContent = `₹${selectedProduct.price}`;
  document.getElementById("product-stock").textContent = `In Stock: ${selectedProduct.stock}`;
  document.getElementById("product-desc").textContent = selectedProduct.description || "No description available.";

  // Display images
  const gallery = document.getElementById("image-gallery");
  gallery.innerHTML = ""; // clear previous

  selectedProduct.images?.forEach((url) => {
    const img = document.createElement("img");
    img.src = url;
    img.className = "product-image"; // use class defined in your CSS
    gallery.appendChild(img);
  });
}

window.increaseQty = function () {
  quantity++;
  document.getElementById("quantity").textContent = quantity;
};

window.decreaseQty = function () {
  if (quantity > 1) quantity--;
  document.getElementById("quantity").textContent = quantity;
};

document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  if (!selectedProduct) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: productId,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.images?.[0] || "",
      qty: quantity
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("✅ Product added to cart!");
});

// Buy Now Logic
document.getElementById("buy-now-btn").addEventListener("click", () => {
  if (!selectedProduct) return;

  // You can pass order data to a checkout page or trigger payment here
  localStorage.setItem("buyNow", JSON.stringify({
    id: productId,
    name: selectedProduct.name,
    price: selectedProduct.price,
    image: selectedProduct.images?.[0] || "",
    qty: quantity
  }));

  window.location.href = "checkout.html"; // redirect to payment/checkout
});

loadProduct();
