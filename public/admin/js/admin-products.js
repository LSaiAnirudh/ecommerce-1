// File: admin/js/admin-products.js
import {
  db,
  collection,
  getDocs,
  doc,
  deleteDoc,
  updateDoc
} from "../../js/firebase.js";

// 🔐 Admin Auth Check
if (localStorage.getItem("adminLoggedIn") !== "true") {
  window.location.href = "admin-login.html";
}

const productList = document.getElementById("product-list");

// 🔃 Load all products
async function loadProducts() {
  productList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "products"));
  snapshot.forEach((docSnap) => {
    const product = docSnap.data();
    const id = docSnap.id;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${product.images?.[0]}" class="thumb" /></td>
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td>${product.stock}</td>
      <td>
        <button class="btn-outline small" data-id="${id}" data-name="${product.name}" data-price="${product.price}" data-stock="${product.stock}" onclick="openEditModal(this)">Edit</button>
        <button class="btn-remove small" onclick="deleteProduct('${id}')">Delete</button>
      </td>
    `;

    productList.appendChild(row);
  });
}

// 🗑️ Delete product
window.deleteProduct = async (id) => {
  if (!confirm("Are you sure you want to delete this product?")) return;

  try {
    await deleteDoc(doc(db, "products", id));
    alert("Product deleted successfully.");
    loadProducts();
  } catch (error) {
    alert("Error deleting product: " + error.message);
  }
};

// ✏️ Open edit modal
window.openEditModal = (btn) => {
  document.getElementById("edit-modal").classList.remove("hidden");
  document.getElementById("edit-id").value = btn.dataset.id;
  document.getElementById("edit-name").value = btn.dataset.name;
  document.getElementById("edit-price").value = btn.dataset.price;
  document.getElementById("edit-stock").value = btn.dataset.stock;
};

// ❌ Close modal
document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("edit-modal").classList.add("hidden");
});

// ✅ Handle update
document.getElementById("edit-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("edit-id").value;
  const name = document.getElementById("edit-name").value;
  const price = parseFloat(document.getElementById("edit-price").value);
  const stock = parseInt(document.getElementById("edit-stock").value);

  try {
    await updateDoc(doc(db, "products", id), {
      name,
      price,
      stock
    });

    alert("Product updated successfully.");
    document.getElementById("edit-modal").classList.add("hidden");
    loadProducts();
  } catch (error) {
    alert("Failed to update product: " + error.message);
  }
});

loadProducts();
