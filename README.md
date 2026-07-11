# 📚 Modern Library Management System

![Project Status](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20PostgreSQL%20%7C%20EJS-blue?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-MVC%20Pattern-green?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-Role%20Based%20Access-blue?style=for-the-badge)
> **A production-ready, raw-SQL, full-stack library operating system.**  
> Built to handle user management, granular inventory tracking, and transaction checkouts without the structural bloat of heavy ORMs. Features an immersive, responsive interface.

---

## ✨ Key Features

### 🔐 **Advanced Security & Authentication**
*   **Dual-Strategy Auth:** Seamless integration of localized form-based login with encrypted credentials alongside secure **Google OAuth 2.0 via Passport.js**.
*   **Stateless Session Architecture:** Employs cryptographically signed **JSON Web Tokens (JWT)** issued and stored inside secure client browser containers.
*   **XSS & Extensibility Guard:** Hardened cookie configurations utilizing strict `httpOnly` attributes, completely sealing session secrets from client-side JavaScript access.
*   **Role-Based Access Control (RBAC):** Tiered operational layers separating standard users (view profiles, browse catalog, borrow items) from system administrators (full user pruning, catalog CRUD, global database resetting).
*   **SQL Injection Immunity:** Zero reliance on string concatenation for database requests. 100% of data execution patterns leverage **Parameterized Queries (Prepared Statements)**.

### 🎨 **Frontend Magic**
*   **Procedural 3D Book Covers:** Books lacking raw cover artwork automatically generate a 3D-rendered hardback layout with randomized spine gradients using pure CSS3.
*   **Immersive UI Engine:** Modern styling workflows introducing glassmorphic layouts, floating action panes, and responsive dashboard tracking.
*   **Dynamic Data Contextualization:** Automatically extracts profile metadata to render custom color-themed avatar components and real-time checkout countdown tickers.

### ⚙️ **Backend Engineering**
*   **Strict MVC Architecture:** Clean division of operational responsibilities (Models, Views, Controllers) to maximize project maintainability.
*   **Acid Transactions (PostgreSQL Client Pool):** Critical multi-table updates (e.g., executing a user profile alongside an address profile simultaneously) are wrapped in strict SQL Transactions (`BEGIN`, `COMMIT`, `ROLLBACK`) to protect data state integrity.
*   **Hand-Optimized Schema Natively:** Zero reliance on abstractions like Sequelize, Prisma, or TypeORM. Every operational hook targets raw relational constraints built for execution efficiency.

---

## 🛠️ The Tech Stack

*   **Runtime:** Node.js
*   **Framework:** Express.js (Router-level & Global session middleware integration)
*   **Database:** PostgreSQL (`pg` pool connection optimization engine)
*   **Authentication & Security:** JWT (`jsonwebtoken`), Passport.js (`passport-google-oauth20`), `bcryptjs`, `cookie-parser`
*   **Validation:** Server-side schema sanity shielding using `express-validator`
*   **Templating Engine:** EJS (Embedded JavaScript) utilizing universal header/footer partial fragments
*   **Styling Engine:** Tailored UI design schemas (CSS Grid / Flexbox Layouts / 3D Transforms)

---

## 🔒 Deep Dive: Security Topology

### 1. The Dynamic Middleware Pipeline
The application enforces strict structural access control checks at the Express router layer. Secure endpoints require passing two consecutive gatekeepers before running business controller queries:

[ Request Path ] ──► [ Middleware 1: requireAuth ] ──► [ Middleware 2: authorizeRoles('admin') ] ──► [ Database Exec ]
1. **`requireAuth`**: Extracts the encrypted `jwt` cookie container, validates the signature key using environmental secrets, and binds the decrypted payload onto `req.user`.
2. **`authorizeRoles(...allowedRoles)`**: Scans the validated `req.user.role` parameter against array criteria. If standard users attempt to access endpoint paths restricted to administrators, the thread immediately intercepts execution and issues an HTTP `403 Forbidden` response.

### 2. Conditional UI Architecture
The UI relies on **Conditional UI Rendering** utilizing Express global response local parameters (`res.locals.currentUser`). Component buttons, administrative command actions, and administrative navigation menus are dynamically injected or cleanly hidden at compilation depending on the user's current session state.

---

## 🔮 Roadmap
- [x] **Relational Borrowing Logic:** Link Users to Books seamlessly across the schema.
- [x] **Role-Based Access Control (RBAC):** Implemented separate secure user areas and administrative dashboard configurations.
- [x] **Secure Authentication Core:** Local authorization pipelines alongside Google OAuth workflows.
- [ ] **Return Validation System:** Update transaction `return_date` metrics and compute overdue fee balances.
- [ ] **Omni-Search Engine:** Filter global database indexes by matching ISBN strings, categories, or author attributes.

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Abel-et/Modern-Library-Managment-System-.git
cd Modern-Library-Managment-System-
npm install
```

### 2. Environment Configuration
Create a `.env` file in your root folder and set up your Postgres parameters:
```ini
PORT=5000
DATABASE_URL=postgresql://<username>:<password>@<host>:<port>/<database>?sslmode=require
JWT_SECRET=your_fallback_cryptographic_signature_key
GOOGLE_CLIENT_ID=your_google_developer_client_id
GOOGLE_CLIENT_SECRET=your_google_developer_client_secret
```

### 3. Spin Up Local Environment
```bash
# Run using the configured Node engine environment script
npm start

# Run in Development mode using Nodemon watcher hot-reloading
npm run dev