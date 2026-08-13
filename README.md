# 🛒 NexusMart

> A premium, full-stack E-Commerce platform built with the MERN stack.

NexusMart is a modern, responsive, and feature-rich online shopping application. It features a scalable architecture divided into a customer-facing storefront, a powerful dedicated admin dashboard, and a robust backend API.

---

## ✨ Features

### 🛍️ User Experience (Frontend)
* **Authentication:** Secure Login and Registration with JWT (JSON Web Tokens).
* **Dynamic Catalog:** Browse extensive product collections with high-quality images.
* **Smart Selections:** Customize purchases by selecting specific sizes, colors, and adjusting quantities.
* **Shopping Cart:** Add, remove, and update items in a persistent shopping cart.
* **Secure Checkout:** Integrated payment gateway for seamless transactions.
* **Order Tracking:** View order history and monitor real-time delivery status.

### ⚙️ Admin Dashboard (Admin)
* **Dedicated Portal:** Separate secure web application strictly for administrators.
* **Inventory Management:** Add new products with image uploads, pricing, available sizes, and descriptions.
* **Product Editing:** Update or delete existing products on the fly.
* **Order Management:** View incoming orders and update delivery statuses for customers.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend & Admin** | React.js, Vite, Tailwind CSS, React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Authentication** | JSON Web Tokens (JWT), bcrypt.js |
| **Payment Gateway**| Stripe / Razorpay |
| **Image Hosting** | Cloudinary / AWS S3 |

---

## 📂 Project Structure

```text
NexusMart/
├── frontend/          # React + Vite application (Customer Storefront)
├── admin/             # React + Vite application (Admin Dashboard)
├── backend/           # Node.js + Express application (API Server)
├── .gitignore         # Ignored files for Git
└── README.md          # Project documentation
