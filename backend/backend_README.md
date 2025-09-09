# Backend

This is the **backend** of the monolithic project.  
It provides APIs, handles server-side logic, and serves the frontend build files.

---

## 🚀 Development

```bash
# Install dependencies
npm install

# Start backend server (development)
npm run dev

# Start backend server (production)
npm start
```

---

## 📂 Folder Structure

```
backend/
  ├── routes/       # API route handlers
  ├── models/       # Database models
  ├── controllers/  # Business logic
  ├── public/       # Serves frontend build files (from frontend/dist)
  ├── server.js     # Entry point
  ├── package.json  # Dependencies & scripts
  └── README.md
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

---

### **1. Health Check**
**Endpoint:**  
```
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "message": "Backend is running"
}
```

---

### **2. Users List**
**Endpoint:**  
```
GET /api/users
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com"
  },
  {
    "id": 2,
    "name": "Bob",
    "email": "bob@example.com"
  }
]
```

---

### **3. User by ID**
**Endpoint:**  
```
GET /api/users/:id
```

**Example Request:**
```
GET /api/users/1
```

**Response:**
```json
{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}
```

**Error (not found):**
```json
{
  "error": "User not found"
}
```

---

## 📌 Notes
- The backend automatically serves the frontend build from `public/`.
- Place environment variables in `.env` (ignored by git).
