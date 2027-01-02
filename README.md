# TaskFlow — Full-Stack Task Management Application

**TaskFlow** is a full-stack task management web application built with React, Material UI, Node.js, Express.js, Sequelize ORM, and MySQL. It provides secure cookie-based authentication, a responsive analytics dashboard, full task CRUD operations with server-side search/filtering/sorting/pagination, deadline alerts, and in-app notifications.

---

## Features

- **User Registration & Login**: Client-side validation (React Hook Form + Yup) paired with backend validation (`express-validator`).
- **JWT Authentication with `HttpOnly` Cookies**: Signed JWTs stored in `HttpOnly`, `SameSite=Lax` cookies (`secure` in production), verified on protected routes via `authMiddleware`.
- **Dashboard Statistics & Charts**: Real-time counts for **Total Tasks**, **Pending**, **In Progress**, and **Completed** tasks, plus a **Status Overview** donut chart and **Priority Breakdown** progress bars.
- **Task Management (CRUD & Status Tracking)**: Create, view details, edit, and soft-delete tasks with `Low`/`Medium`/`High` priority, `Pending`/`In Progress`/`Completed` status, due date picker, and confirmation dialogs.
- **Search, Filtering, Sorting & Pagination**: Debounced title search, status and priority filters, sorting by `created_at` or `due_date`, and server-side pagination (`5`, `10`, `25`, `50` rows per page).
- **Task Deadline Alerts**: Dashboard alert section highlighting non-completed tasks that are overdue or due within the next 2 days (IST `utcOffset(330)`).
- **In-App Notifications**: Navbar notification bell with unread indicator dot, paginated dropdown (`5` per page), and mark-as-read / mark-all-as-read actions triggered on task creation, update, and deletion.
- **Dark & Light Theme**: Dark mode by default with a Navbar toggle to switch between Dark and Light themes, persisted in `localStorage`.

---

## Tech Stack

### Frontend
- **React 19** + **Vite 8** (ES Modules)
- **Material UI (`@mui/material`, `@mui/icons-material`)**
- **React Router DOM v7**
- **Axios** (`withCredentials: true`)
- **React Hook Form** + **Yup** (`@hookform/resolvers`)
- **Notistack** (toast notifications)
- **Moment.js** (date formatting)

### Backend
- **Node.js** + **Express.js 5** (`"type": "module"`)
- **Sequelize ORM**
- **JSON Web Tokens (`jsonwebtoken`)** + **`cookie-parser`**
- **`bcryptjs`** (password hashing)
- **`express-validator`** (request validation)
- **`cors`**, **`dotenv`**, **`moment`**, **`nodemon`**

### Database
- **MySQL** (`mysql2` driver) with relational tables (`users`, `tasks`, `notifications`)

---

## Project Highlights

- **User-Scoped Data Access**: Task and notification operations are restricted to the authenticated user. Individual resource queries verify both the resource ID and `req.user.id`.
- **Consistent Soft Deletes & Timestamps**: Users and tasks store `created_at`, `updated_at`, and `deleted_at` as `BIGINT` Unix milliseconds (`moment().valueOf()`), and task deletion sets `deleted_at` instead of hard-deleting rows.
- **Shared Validation Rules**: Matching validation schemas on both frontend (`src/schemas/*`) and backend (`src/schemas/*` + `validateRequest` middleware returning `400`).
- **Server-Side Pagination & Unfiltered Dashboard Counts**: `GET /api/tasks` uses Sequelize `findAndCountAll` for filtered/paginated results while computing status and priority totals across all active tasks for the user.
- **Centralized Theming**: `src/themes/theme.js` defines light/dark palettes, status/priority colors, and component overrides in one place.

---

## Folder Structure

```text
taskflow/
├── .gitignore
├── README.md
├── docs/
│   └── TaskFlow.postman_collection.json
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── database/
│   │   └── schema.sql
│   └── src/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── notificationController.js
│       │   └── taskController.js
│       ├── middlewares/
│       │   ├── authMiddleware.js
│       │   └── validateRequest.js
│       ├── models/
│       │   ├── Notification.js
│       │   ├── Task.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── notificationRoutes.js
│       │   └── taskRoutes.js
│       └── schemas/
│           ├── loginSchema.js
│           ├── registerSchema.js
│           └── taskSchema.js
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vercel.json
    ├── vite.config.js
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── api/
        │   ├── authApi.js
        │   ├── axiosInstance.js
        │   ├── notificationApi.js
        │   └── taskApi.js
        ├── components/
        │   ├── LogoLoader.jsx
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── Sidebar.jsx
        │   ├── TaskDialog.jsx
        │   ├── TaskForm.jsx
        │   ├── TaskTable.jsx
        │   └── TaskViewDialog.jsx
        ├── layouts/
        │   ├── AuthLayout.jsx
        │   └── MainLayout.jsx
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── EditTask.jsx
        │   ├── Login.jsx
        │   ├── NotFound.jsx
        │   ├── Register.jsx
        │   └── Tasks.jsx
        ├── schemas/
        │   ├── loginSchema.js
        │   ├── registerSchema.js
        │   └── taskSchema.js
        └── themes/
            └── theme.js
```

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **npm**
- **MySQL** (v8.0+ or MariaDB)

---

## Installation & Setup

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

Create `backend/.env` from `backend/.env.example`:
```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_NAME=taskflow
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password

JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=1d
```

> `NODE_ENV=production` switches the auth cookie to `SameSite=None` and `Secure=true` for cross-origin HTTPS deployments.

Create `frontend/.env` from `frontend/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Database Setup

Create the MySQL database and import `backend/database/schema.sql` to create the `users`, `tasks`, and `notifications` tables:

```sql
CREATE DATABASE IF NOT EXISTS taskflow;
USE taskflow;
```

```bash
mysql -u your_mysql_username -p taskflow < backend/database/schema.sql
```

---

## Running the Application

Run the backend and frontend in separate terminals:

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev
```

```bash
# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Auth | Description | Status Codes |
|---|---|---|---|---|
| `GET` | `/health` | No | API health check | `200` |
| `POST` | `/auth/register` | No | Register a new user | `201`, `400`, `409`, `500` |
| `POST` | `/auth/login` | No | Authenticate user & set `token` cookie | `200`, `400`, `401`, `500` |
| `POST` | `/auth/logout` | No | Clear `token` cookie | `200` |
| `GET` | `/auth/profile` | Yes | Get authenticated user profile | `200`, `401`, `404`, `500` |
| `POST` | `/tasks` | Yes | Create a task | `201`, `400`, `401`, `500` |
| `GET` | `/tasks` | Yes | List tasks (`page`, `limit`, `search`, `status`, `priority`, `sortBy`) & `counts` | `200`, `401`, `500` |
| `GET` | `/tasks/:id` | Yes | Get single task by ID | `200`, `401`, `404`, `500` |
| `PUT` | `/tasks/:id` | Yes | Update task by ID | `200`, `400`, `401`, `404`, `500` |
| `DELETE` | `/tasks/:id` | Yes | Soft-delete task by ID | `200`, `401`, `404`, `500` |
| `GET` | `/notifications` | Yes | List notifications (`page`, 5 per page) & `unreadCount` | `200`, `401`, `500` |
| `GET` | `/notifications/unread-count` | Yes | Get unread notification count | `200`, `401`, `500` |
| `PATCH` | `/notifications/:id/read` | Yes | Mark single notification as read | `200`, `401`, `404`, `500` |
| `PATCH` | `/notifications/read-all` | Yes | Mark all user notifications as read | `200`, `401`, `500` |

### Postman Collection

Import [docs/TaskFlow.postman_collection.json](docs/TaskFlow.postman_collection.json) into Postman. It includes `Auth`, `Tasks`, and `Notifications` folders, `baseUrl` and `taskId` collection variables, sample JSON bodies, and automatic `HttpOnly` cookie handling after running **Login User**.

---

## Deployment & Live URLs

- **Frontend**: `https://your-frontend-url.vercel.app` *(placeholder — replace with your deployed Vercel URL)*
- **Backend API**: `https://your-backend-url.onrender.com/api` *(placeholder — replace with your deployed backend URL)*
- **API Routing / `/api` Proxy**:
  - The frontend reads `VITE_API_URL` in `frontend/src/api/axiosInstance.js` (`withCredentials: true`).
  - `frontend/vercel.json` currently configures the SPA rewrite (`/(.*) -> /index.html`), so production requests go directly to the backend URL set in `VITE_API_URL` (or via a `/api` rewrite if you add one in `vercel.json`).
- **Free Plan Wake-Up Delay**: If the backend is hosted on a free-tier service (such as Render's free plan), the server spins down after inactivity—the first request may take **30–60 seconds** to wake up.

---

## Security Notes

- Passwords are hashed with `bcryptjs` (`10` salt rounds) and excluded from all API responses.
- JWTs are stored in `HttpOnly` cookies (`SameSite=Lax` in development, `SameSite=None` + `Secure=true` when `NODE_ENV=production`), preventing client-side JavaScript token access.
- CORS is restricted to `CLIENT_URL` with `credentials: true`.
- Environment secrets (`DB_PASSWORD`, `JWT_SECRET`) stay strictly on the backend and are ignored by `.gitignore`.

---

## Screenshots

### Login Page
![Login Page](./screenshots/login.png)

### Register Page
![Register Page](./screenshots/register.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Dashboard Overview & Tasks
![Dashboard Tasks](./screenshots/dashboard1.png)

### Tasks Page
![Tasks Page](./screenshots/tasks.png)

### Light Mode
![Light Mode](./screenshots/lightmode.png)
