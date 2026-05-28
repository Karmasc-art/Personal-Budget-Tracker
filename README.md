# Personal Budget Tracker (Web Tech II - Project II)

A lightweight, full-stack personal budget tracking application built using **Node.js, Express, and SQLite3**. This project implements a clean Model-View-Controller (MVC) architecture, custom global error handling, and robust data filtering to manage dynamic relational data without anomalies.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** HTML5, CSS3 (Modern Flexbox layout, standard-compliant properties), JavaScript (Vanilla ES6 Async/Fetch API)
- **Backend:** Node.js, Express.js (RESTful API Design)
- **Database:** SQLite3 (Relational persistence storage using `sqlite` wrapper)
- **Architecture Pattern:** Model-View-Controller (MVC)

---

## 📂 Project Structure

```text
Budget tracker web project/
├── config/
│   └── db.js                 # SQLite database initialization & seeding
├── controllers/
│   ├── categoryController.js # Handles category business logic
│   └── transactionController.js # Handles transaction business logic
├── models/
│   ├── categoryModel.js      # Raw SQL queries for category data entities
│   └── transactionModel.js   # Raw SQL queries for transaction records
├── routes/
│   ├── categoryRoutes.js     # API route mappings for categories
│   └── transactionRoutes.js  # API route mappings for transactions
├── middleware/
│   └── errorHandler.js       # Global centralized error handling boundary
├── index.html                # Client-side interface dashboard
├── script.js                 # Dynamic data rendering & conditional filtering logic
├── style.css                 # Application layout styles
├── server.js                 # Root entry point & middleware server setup
└── package.json              # Application dependencies and execution scripts

key features:
1.Relational Database Seeding: The application checks and automatically creates tables and initial system categories (Salary, Allowance, Food & Groceries, Transportation, etc.) upon backend system startup.
2.Client-Side Validation Guard: The frontend dynamically checks the chosen transaction type (Income vs Expense) and filters the available Category relations to completely prevent mismatch anomalies before hitting the database.
3.Data Persistence: Full RESTful operations mapping (GET, POST, PUT, DELETE) stored directly on your computer's local drive using persistent SQL tables.  
4.Centralized Error Boundary: Any internal script failures trigger safe custom JSON payloads (500 Internal Server Error) instead of completely halting the backend operational execution thread.  

Installation and pre-requisite:
1.install node.js
2.bash npm install
3.now bash npm run dev to boot up development server
4. in your preferend browser type this line http://localhost:5000  to launch the app
