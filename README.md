# Full Stack Authentication & Task Dashboard Application

This is a **full-stack web application** built using **React (Vite)** for the frontend and **Node.js + Express + MongoDB** for the backend.  
The project demonstrates **JWT-based authentication**, **protected routes**, and **secure API communication** between frontend and backend.

---

## 🚀 Features

- User Login with JWT authentication
- Secure token storage using `localStorage`
- Axios interceptor to auto-attach token
- Backend token verification middleware
- Protected dashboard route
- Automatic redirect if token is missing
- Logout functionality (clears token + redirects)
- Clean frontend-backend separation

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- CORS

---

## 📂 Project Structure

# Full Stack Authentication & Task Dashboard Application

This is a **full-stack web application** built using **React (Vite)** for the frontend and **Node.js + Express + MongoDB** for the backend.  
The project demonstrates **JWT-based authentication**, **protected routes**, and **secure API communication** between frontend and backend.

---

## 🚀 Features

- User Login with JWT authentication
- Secure token storage using `localStorage`
- Axios interceptor to auto-attach token
- Backend token verification middleware
- Protected dashboard route
- Automatic redirect if token is missing
- Logout functionality (clears token + redirects)
- Clean frontend-backend separation

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- CORS

---

## 📂 Project Structure

frontend-backend-assignment/
│
├── frontend/
│ ├── src/
│ │ ├── Login.jsx
│ │ ├── Dashboard.jsx
│ │ ├── ProtectedRoute.jsx
│ │ ├── api.js
│ │ ├── App.jsx
│ │ └── main.jsx
│ │
│ ├── package.json
│ └── vite.config.js
│
├── backend/
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── taskRoutes.js
│ │
│ ├── middleware/
│ │ └── authMiddleware.js
│ │
│ ├── models/
│ │ └── User.js
│ │
│ ├── app.js
│ └── server.js
│
└── README.md


---

## ⚙️ Setup & Installation

### 1️⃣ FBackend Setup

```bash
cd backend
npm install
npm run dev
Backend runs on:
http://localhost:5000

### 1️⃣ BFrontend Setup

```bash
cd frontend
npm install
npm run dev
Frontend runs on:
http://localhost:5173

🔑 Environment Variables (Backend)

Create a .env file inside the backend folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

🔐 Authentication Flow

User logs in from frontend

Backend validates credentials

Backend returns JWT token

Token is stored in localStorage

Axios interceptor attaches token to every request

Backend verifies token using middleware

Protected routes are accessible only with valid token

Logout clears token and redirects to login

📌 Summary

This project demonstrates a complete and secure authentication flow using modern web technologies and best practices.
It is suitable for learning full-stack authentication patterns.
