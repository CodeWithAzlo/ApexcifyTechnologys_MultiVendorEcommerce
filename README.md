# 🛒 Multi-Vendor E-Commerce Platform  
### Built for **Apexcify Technologys**

<p align="center">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/github/explore/main/topics/ecommerce/ecommerce.png" alt="E-Commerce Banner" width="100%" />
</p>

---

## 🚀 Project Overview

This is a **full-stack Multi-Vendor E-Commerce Platform** developed for **Apexcify Technologys**.  
The system enables **multiple vendors to sell products**, **customers to place orders**, and **admins to manage the platform**.

Built using **modern scalable architecture**, secure authentication, and production-ready backend practices.

---

## 🏢 Company

**Apexcify Technologys**  
> Delivering scalable digital solutions with modern web technologies.

---

## 🧩 Key Features

### 👤 Authentication
- User registration & login
- Secure cookie-based authentication
- Role-based access (User / Vendor / Admin)

### 🛍️ Products
- Multi-vendor product listing
- Product management (Create / Update / Delete)
- Category-based browsing

### 📦 Orders
- Place and track orders
- Vendor-specific order visibility
- Order status management

### 🛠️ Admin Panel
- Manage users, vendors, products, and orders
- Centralized administrative control

### ⚙️ Backend Highlights
- Centralized error handling
- Async error support using `express-async-errors`
- Health check endpoint
- Modular route architecture

---

## 🧑‍💻 Tech Stack

### 🖥️ Frontend
<p>
  <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TanStack%20Query-5.x-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" />
  <img src="https://img.shields.io/badge/Zustand-State%20Management-000000?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Axios-HTTP%20Client-5A29E4?style=for-the-badge&logo=axios&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

### 🧠 Backend
<p>
  <img src="https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" />
</p>

### 🗄️ Database
<p>
  <img src="https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Mongoose-7.x-880000?style=for-the-badge" />
</p>

---
## 🎨 Frontend Architecture

The frontend is built with **React 18** and follows a modern, scalable architecture:

- **TanStack React Query**
  - Handles all API requests
  - Server-state management
  - Automatic caching, refetching, and synchronization

- **Zustand**
  - Lightweight global state management
  - Used for authentication state and token storage
  - Persistent state handling

- **Axios**
  - Centralized HTTP client
  - Request & response interceptors
  - Automatic token injection
  - Global error handling

This setup ensures **clean separation of concerns**, better performance, and maintainable frontend code.



## 📂 Project Structure

```text
root/
│── backend/
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   └── utils/
│
│── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── home.png
│   │   │   ├── order.png
│   │   │   └── register.png
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│
└── README.md
```
## 🧪 Backend Core (app.js)
```
GET /api/health
Response: { "ok": true }
```

## 🖼️ Application Screenshots

🏠 Home Page

<img src="./frontend/src/assets/home.png" alt="Home Page" width="100%" />
📝 Register Page
<img src="./frontend/src/assets/register.png" alt="Register Page" width="100%" />
📦 Orders Page
<img src="./frontend/src/assets/order.png" alt="Orders Page" width="100%" />

## ⚙️ Environment Variable
```
Backend (.env)
PORT=5000
CLIENT_URL=http://localhost:3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
## ▶️ Running the Project Locally

```
Backend
cd backend
npm install
npm run dev
```
## Frontend
```
cd frontend
npm install
npm start
```
## 🧠 Best Practices Followed

Clean and modular folder structure

Centralized error handling

Secure middleware usage

Scalable REST API design

Production-ready Express setup

## 📌 Future Enhancements

Payment gateway integration

Vendor dashboards

Product reviews & ratings

Admin analytics panel

Docker & CI/CD deployment

## 👨‍💻 Author
Developed for: Apexcify Technologys
Role: Full-Stack Development

---
