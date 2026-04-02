# 💰 Finance Dashboard Backend

A backend system for a Finance Dashboard that manages users, financial transactions, and role-based access control. Built using Node.js, Express, and MongoDB, the application provides secure authentication, transaction management, and analytical APIs for financial insights.

---

## 🚀 Features

* 🔐 Session-based Authentication (Login/Register/Logout)
* 👥 Role-Based Access Control (Viewer, Analyst, Admin)
* 💸 Transaction Management (CRUD operations)
* 📊 Dashboard Analytics APIs
* 🧾 Filtering (date, category, type)
* 🗑️ Soft Delete functionality
* ✅ Input validation using Joi
* ⚡ Clean MVC architecture

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* Express Session
* Connect Mongo
* Joi (Validation)
* bcryptjs (Password hashing)

---

## 📂 Project Structure

```
FinTechDashboard/
│── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│   └── transactionController.js
│
│── models/
│   ├── User.js
│   └── Transaction.js
│
│── routes/
│   ├── auth.js
│   ├── dashboard.js
│   ├── transactions.js
│   └── users.js
│
│── middleware/
│   └── roleMiddleware.js
│
│── utils/
│   ├── AppError.js
│   ├── catchAsync.js
│   └── validate.js
│
│── app.js
│── .env
│── package.json
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/FinTechDashboard.git
cd FinTechDashboard
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Create `.env` file

```
MONGO_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

---

### 4️⃣ Run the server

```
nodemon app.js
```

Server will run on:

```
http://localhost:3000
```

---

## 🔑 Authentication APIs

### ➤ Register

POST `/api/auth/register`

### ➤ Login

POST `/api/auth/login`

### ➤ Logout

POST `/api/auth/logout`

---

## 💸 Transaction APIs

### ➤ Get all transactions

GET `/api/transactions`

### ➤ Create transaction (Admin only)

POST `/api/transactions`

### ➤ Update transaction (Admin only)

PUT `/api/transactions/:id`

### ➤ Delete transaction (Admin only)

DELETE `/api/transactions/:id`

---

## 📊 Dashboard APIs

### ➤ Summary

GET `/api/dashboard/summary`

### ➤ Category-wise data

GET `/api/dashboard/by-category`

### ➤ Monthly trends

GET `/api/dashboard/monthly`

### ➤ Recent transactions

GET `/api/dashboard/recent`

---

## 👥 User Management APIs

### ➤ Get all users (Admin)

GET `/api/users`

### ➤ Update user role/status (Admin)

PATCH `/api/users/:id`

---

## 🔐 Role Permissions

| Role    | Permissions                          |
| ------- | ------------------------------------ |
| Viewer  | View data only                       |
| Analyst | View + Dashboard insights            |
| Admin   | Full access (CRUD + user management) |

---

## ⚠️ Important Notes

* Session-based authentication is used
* Protected routes require login
* Admin role is required for modifying data
* Soft delete is implemented for transactions

---

## 📌 Assumptions

* Default role is set to `viewer` during registration
* Role changes are handled by admin manually
* MongoDB is used for persistence

---

## 🚀 Future Improvements

* JWT Authentication
* Pagination & Search
* Rate Limiting
* Unit Testing
* API Documentation (Swagger)

---

## 👩‍💻 Author

Shreya Vispute

---

## ⭐ Conclusion

This project demonstrates backend design, API structuring, role-based access control, and financial data handling in a clean and maintainable way.
