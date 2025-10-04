// File: admin/js/admin-orders.js
import {
  db,
  collection,
  getDocs,
  doc,
  updateDoc
} from "../../js/firebase.js";

// 🔐 Admin Auth Check
if (localStorage.getItem("adminLoggedIn") !== "true") {
  window.location.href = "admin-login.html";
}

const orderList = document.getElementById("order-list");

// 🔃 Load orders
async function loadOrders() {
  const snapshot = await getDocs(collection(db, "orders"));
  orderList.innerHTML = "";

  snapshot.forEach((docSnap) => {
    const order = docSnap.data();
    const id = docSnap.id;

    const date = order.createdAt?.toDate().toLocaleString() || "N/A";
    const user = order.userEmail || order.userId || "Unknown";
    const status = order.status || "Pending";
    const total = order.total || 0;
    const items = order.cart?.map(i => `${i.name} x${i.qty}`).join("<br>") || "";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user}</td>
      <td>${date}</td>
      <td>₹${total}</td>
      <td>
        <select data-id="${id}" class="status-dropdown">
          <option value="Pending" ${status === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Shipped" ${status === "Shipped" ? "selected" : ""}>Shipped</option>
          <option value="Delivered" ${status === "Delivered" ? "selected" : ""}>Delivered</option>
          <option value="Cancelled" ${status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td>${items}</td>
      <td><button class="btn-outline small" onclick="alert('User Address: ${order.address || "N/A"}')">View</button></td>
    `;

    orderList.appendChild(row);
  });

  attachStatusListeners();
}

// 🔁 Attach dropdown update
function attachStatusListeners() {
  document.querySelectorAll(".status-dropdown").forEach(dropdown => {
    dropdown.addEventListener("change", async () => {
      const id = dropdown.dataset.id;
      const newStatus = dropdown.value;

      try {
        await updateDoc(doc(db, "orders", id), {
          status: newStatus
        });
        alert("Order status updated.");
      } catch (err) {
        console.error(err);
        alert("Failed to update status.");
      }
    });
  });
}

loadOrders();
