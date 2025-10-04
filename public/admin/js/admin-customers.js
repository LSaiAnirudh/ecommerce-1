// File: admin/js/admin-customers.js
import {
  db,
  collection,
  getDocs
} from "../../js/firebase.js";

const customerList = document.getElementById("customer-list");

async function loadCustomers() {
  customerList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "users"));
  snapshot.forEach((docSnap) => {
    const user = docSnap.data();
    const id = docSnap.id;

    const registered = user.createdAt?.toDate().toLocaleDateString() || "N/A";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.email || "Unknown"}</td>
      <td>${id}</td>
      <td>${registered}</td>
    `;
    customerList.appendChild(row);
  });
}

loadCustomers();
