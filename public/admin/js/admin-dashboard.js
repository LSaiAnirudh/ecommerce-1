// File: admin/js/admin-dashboard.js
import {
  db,
  collection,
  getDocs
} from "../../js/firebase.js";

async function countDocuments(colName) {
  const snapshot = await getDocs(collection(db, colName));
  return snapshot.size;
}

async function loadDashboard() {
  const products = await countDocuments("products");
  const orders = await countDocuments("orders");
  const customers = await countDocuments("users");
  const reviews = await countDocuments("reviews");

  document.querySelector("#total-products .count").textContent = products;
  document.querySelector("#total-orders .count").textContent = orders;
  document.querySelector("#total-customers .count").textContent = customers;
  document.querySelector("#total-reviews .count").textContent = reviews;
}

async function renderOrdersChart() {
  const ordersSnap = await getDocs(collection(db, "orders"));
  const dailyCounts = {};

  ordersSnap.forEach((doc) => {
    const date = doc.data().createdAt?.toDate().toLocaleDateString();
    if (date) {
      dailyCounts[date] = (dailyCounts[date] || 0) + 1;
    }
  });

  const labels = Object.keys(dailyCounts);
  const data = Object.values(dailyCounts);

  new Chart(document.getElementById("ordersChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Orders",
        data,
        backgroundColor: "#4CAF50"
      }]
    },
    options: { responsive: true }
  });
}

async function renderStockChart() {
  const productsSnap = await getDocs(collection(db, "products"));
  const labels = [];
  const data = [];

  productsSnap.forEach((doc) => {
    const p = doc.data();
    labels.push(p.name);
    data.push(p.stock || 0);
  });

  new Chart(document.getElementById("stockChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Stock",
        data,
        backgroundColor: "#2196F3"
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true
    }
  });
}

async function renderCategoryChart() {
  const ordersSnap = await getDocs(collection(db, "orders"));
  const categoryCounts = {};

  ordersSnap.forEach((doc) => {
    const cart = doc.data().cart || [];
    cart.forEach((item) => {
      const category = item.category || "Others";
      categoryCounts[category] = (categoryCounts[category] || 0) + (item.qty || 1);
    });
  });

  const labels = Object.keys(categoryCounts);
  const data = Object.values(categoryCounts);

  new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#8BC34A", "#9C27B0"]
      }]
    },
    options: { responsive: true }
  });
}

// Run all
loadDashboard();
renderOrdersChart();
renderStockChart();
renderCategoryChart();
