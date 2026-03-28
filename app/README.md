# 🚀 Dockerized MongoDB Full Stack App

---

## 📌 Project Overview

A **full-stack Dockerized web application** with:

* 🔐 Authentication (Signup/Login)
* 👤 User-specific data
* 🧾 CRUD operations (Create, Read, Update, Delete)
* 🔄 Persistent login (after refresh)

---

## 🧠 Tech Stack

| Layer    | Technology             |
| -------- | ---------------------- |
| Frontend | HTML, CSS, JavaScript  |
| Backend  | Node.js, Express       |
| Database | MongoDB                |
| DevOps   | Docker, Docker Compose |

---

## 🏗️ Architecture

```
Frontend (HTML + JS)
        ↓
Backend (Express API)
        ↓
MongoDB (Database)
```

---

## 🐳 Docker Setup

### ▶️ Run Project

```bash
docker compose up -d --build
```

### ⏹️ Stop Project

```bash
docker compose down
```

---

## 🌐 Application URLs

| Service       | URL                   |
| ------------- | --------------------- |
| Frontend App  | http://localhost:5000 |
| Mongo Express | http://localhost:8081 |

---

## 📸 Screenshots

> 📌 Add your screenshots in a folder named `screenshots/`

### 🔐 Login Page

![Login](screenshots/login.png)

### 👤 Dashboard

![Dashboard](screenshots/dashboard.png)

### 📦 MongoDB Data

![Database](screenshots/db.png)

---

## 📦 Database Design

### 🔐 accounts collection

```json
{
  "_id": ObjectId,
  "username": "user1",
  "password": "123"
}
```

### 👤 users collection

```json
{
  "_id": ObjectId,
  "name": "Rahul",
  "userId": ObjectId
}
```

---

## ⚙️ API Endpoints

### 🔐 Auth

| Method | Endpoint | Description   |
| ------ | -------- | ------------- |
| POST   | /signup  | Register user |
| POST   | /login   | Login user    |

---

### 👤 CRUD

| Method | Endpoint       | Description |
| ------ | -------------- | ----------- |
| GET    | /users/:userId | Fetch users |
| POST   | /add           | Add user    |
| DELETE | /delete/:id    | Delete      |
| PUT    | /update/:id    | Update      |

---

## 🎯 Features

* ✅ Login / Signup system
* ✅ User-specific data
* ✅ Persistent session (localStorage)
* ✅ CRUD operations
* ✅ Dockerized environment
* ✅ MongoDB integration

---

## ⚠️ Limitations

* ❌ No password hashing
* ❌ No JWT authentication
* ❌ Basic UI

---

## 🚀 Future Improvements

* 🔐 JWT Authentication
* 🔒 Password hashing (bcrypt)
* 🎨 Modern UI (React / Tailwind)
* 🌍 Deployment (AWS / Render)

---

## 🧪 How to Use

1. Run Docker
2. Open http://localhost:5000
3. Signup → Login
4. Add / Update / Delete users

---

## 📁 Folder Structure

```
my-project/
│
├── docker-compose.yml
├── app/
│   ├── server.js
│   ├── Dockerfile
│   ├── package.json
│   └── public/
│       └── index.html
```

---

---

## ⭐ Support

If you like this project:

👉 Star this repo
👉 Share with friends

---

## 💡 Learning Outcome

* Docker basics
* Full-stack integration
* MongoDB usage
* API development
* Debugging real issues

---
