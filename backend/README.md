# Backend

This is the **backend** of the monolithic project.  
It provides APIs, handles server-side logic, and serves the frontend build files.

---

## 🚀 Development

```bash
# Install dependencies
npm install

# Start backend server
npm run dev

# Start backend in production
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
  "errors": "User not found"
}
```

---

### **4. Cache Check**

**Endpoint:**

```
GET /api/cache/:key
```

**Example Request:**

```
GET /api/users/1
```

**Response:(hit)**

```json
{
  "cache": true,
  "key": "session123",
  "value": {
    "userId": 1,
    "expiresAt": "2025-09-09T12:34:56Z"
  }
}
```

**Response:(miss)**

```json
{
  "cache": false,
  "message": "No entry found for key: session123"
}
```

---

## 📌 Notes

- The backend automatically serves the frontend build from `public/`.
- Place environment variables in `.env` (ignored by git).
