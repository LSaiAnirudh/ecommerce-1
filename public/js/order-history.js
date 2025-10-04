// File: js/order-history.js
import {
  auth,
  onAuthStateChanged,
  db,
  collection,
  query,
  where,
  getDocs
} from "./firebase.js";

// Handle account button
onAuthStateChanged(auth, async (user) => {
  const accountBtn = document.querySelector("#account-btn");
  const container = document.getElementById("order-history-list");

  if (!accountBtn || !container) return;

  if (user) {
    accountBtn.textContent = "Logout";
    accountBtn.onclick = async () => {
      await auth.signOut();
      window.location.reload();
    };

    // 🔍 Fetch user's orders
    const q = query(collection(db, "orders"), where("userId", "==", user.uid));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      container.innerHTML = "<p>You haven't placed any orders yet.</p>";
      return;
    }

    querySnapshot.forEach((doc) => {
      const order = doc.data();
      const orderDate = order.createdAt?.toDate().toLocaleString();

      container.innerHTML += `
        <div class="order-card">
          <h3>Order on ${orderDate}</h3>
          <p><strong>Total:</strong> ₹${order.total}</p>
          <p><strong>Status:</strong> ${order.status}</p>
          <p><strong>Address:</strong> ${order.address}, ${order.city} - ${order.pincode}</p>
          <ul>
            ${order.cart.map(item =>
              `<li>${item.name} x ${item.qty} (₹${item.price})</li>`
            ).join("")}
          </ul>
        </div>
      `;
    });

  } else {
    accountBtn.textContent = "Account";
    accountBtn.onclick = () => {
      window.location.href = "login.html";
    };
    container.innerHTML = "<p>Please log in to view your orders.</p>";
  }
});
