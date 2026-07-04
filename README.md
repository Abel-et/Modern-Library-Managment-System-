# 📚 Modern Library Management System

![Project Status](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20PostgreSQL%20%7C%20EJS-blue?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-MVC%20Pattern-green?style=for-the-badge)

> **A raw-SQL, full-stack library operating system.**  
> Built to handle user management, inventory tracking, and checkouts without the bloat of ORMs. Features a custom 3D CSS interface.

![Dashboard Preview](public/screenshot.png)

---

## ✨ Key Features

### 🎨 **Frontend Magic**
*   **Procedural 3D Book Covers:** Books without images automatically generate a 3D-rendered cover with randomized gradient spines using pure CSS3.
*   **Immersive UI:** Glassmorphism headers, responsive grids, and landing-page style book details.
*   **Dynamic Data:** Profile avatars generated from user initials.

### ⚙️ **Backend Engineering**
*   **Strict MVC Architecture:** Clean separation of concerns (Models, Views, Controllers) for scalability.
*   **Complex SQL Relations:** 
    *   **Users ↔ Addresses:** One-to-One relationship handling.
    *   **Books ↔ Checkouts:** Relational integrity for borrowing logic.
*   **Data Integrity:** Unique constraints on ISBNs to prevent duplicate inventory.
*   **Raw SQL:** No ORMs (Sequelize/TypeORM). All queries are hand-optimized for PostgreSQL.

---

## 🛠️ The Tech Stack

*   **Runtime:** Node.js
*   **Framework:** Express.js (Router-level middleware)
*   **Database:** PostgreSQL (pg-pool for connection management)
*   **Templating:** EJS (Embedded JavaScript)
*   **Styling:** Custom CSS (Flexbox/Grid/Transforms)

---

## 🔮 Roadmap (Upcoming Features)
- [ ] **Borrowing Logic:** Finalize the controller to link Users to Books.
- [ ] **Return System:** Update return_date and calculate overdue fines.
- [ ] **Role-Based Access Control (RBAC):** Admin vs. User dashboards.
- [ ] **Search & Filter:** Find books by ISBN or Author.

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/Abel-et/Modern-Library-Managment-System-.git
cd bibliotheca
npm install
