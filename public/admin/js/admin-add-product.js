// File: admin/js/admin-add-product.js
import {
  db,
  collection,
  addDoc
} from "../../js/firebase.js";

// 🔐 Check Admin Login
if (localStorage.getItem("adminLoggedIn") !== "true") {
  window.location.href = "admin-login.html";
}

// 🖼️ Cloudinary setup
const CLOUD_NAME = "duinzsbi0";
const UPLOAD_PRESET = "ryujin_unsigned";

// DOM elements
const form = document.getElementById("add-product-form");
const imageInput = document.getElementById("images");
const preview = document.getElementById("image-preview");

let uploadedImageURLs = [];

// 🔍 Show image previews
imageInput.addEventListener("change", () => {
  preview.innerHTML = "";
  const files = imageInput.files;
  for (let file of files) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = document.createElement("img");
      img.src = reader.result;
      img.className = "preview-thumb";
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
});

// ☁️ Upload to Cloudinary
async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  return data.secure_url;
}

// ✅ Form submit handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value.trim());
  const stock = parseInt(document.getElementById("stock").value.trim());
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value.trim();
  const files = imageInput.files;

  if (!name || !price || !stock || !category || !description || files.length === 0) {
    alert("Please fill out all fields and upload at least one image.");
    return;
  }

  // Upload images to Cloudinary
  uploadedImageURLs = [];
  for (let file of files) {
    const url = await uploadImage(file);
    uploadedImageURLs.push(url);
  }

  // Firestore save
  await addDoc(collection(db, "products"), {
    name,
    price,
    stock,
    category,
    description,
    images: uploadedImageURLs,
    createdAt: new Date()
  });

  alert("✅ Product added successfully!");
  form.reset();
  preview.innerHTML = "";
});
