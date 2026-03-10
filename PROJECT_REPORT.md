# IronForge Gym Management System — Project Report
---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Folder Structure](#4-folder-structure)
5. [Database Design](#5-database-design)
6. [API Reference](#6-api-reference)
7. [Data Flow](#7-data-flow)
8. [Authentication & Authorization](#8-authentication--authorization)
9. [Frontend Architecture](#9-frontend-architecture)
10. [Component Hierarchy](#10-component-hierarchy)
11. [Role-Based Access Control](#11-role-based-access-control)
12. [Environment Configuration](#12-environment-configuration)
13. [Running the Project](#13-running-the-project)

---

## 1. Project Overview

IronForge Gym Management System is a full-stack web application built to manage gym operations digitally. It supports two user roles — **Admin** and **Member** — each with a dedicated interface.

### Goals

- Allow admins to manage members, plans, trainers, schedules, and subscriptions
- Allow members to register, subscribe to plans, track progress, book trainers, and view schedules
- Secure all sensitive operations with JWT-based authentication and role guards

### Key Features

| Feature | Admin | Member |
|---------|-------|--------|
| Dashboard with live stats | ✓ | ✓ |
| Membership plan management | ✓ | View only |
| Member management | ✓ | — |
| Trainer management | ✓ | Book only |
| Schedule management | ✓ | View only |
| Subscription management | ✓ | Self-subscribe |
| Progress tracking | — | ✓ |
| Payment history | ✓ (all) | ✓ (own) |
| Profile & photo upload | — | ✓ |
| Trainer booking | — | ✓ |

---

## 2. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                           │
│                                                                 │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │              React.js SPA (Vite)                         │  │
│   │                                                          │  │
│   │  ┌─────────────┐  ┌───────────────┐  ┌───────────────┐  │  │
│   │  │ AuthContext │  │  React Router │  │  Axios Client │  │  │
│   │  │  (JWT state)│  │  (Routing)    │  │  (API calls)  │  │  │
│   │  └─────────────┘  └───────────────┘  └───────┬───────┘  │  │
│   └──────────────────────────────────────────────┼───────────┘  │
└──────────────────────────────────────────────────┼──────────────┘
                                                   │ HTTP/JSON
                                                   │ (Bearer Token)
┌──────────────────────────────────────────────────┼──────────────┐
│                      BACKEND SERVER               │              │
│                                                   ▼              │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │              Express.js REST API  (Port 5000)            │  │
│   │                                                          │  │
│   │  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │  │
│   │  │  JWT Protect │  │  adminOnly   │  │  Multer Upload│  │  │
│   │  │  Middleware  │  │  Middleware  │  │  Middleware   │  │  │
│   │  └──────┬───────┘  └──────┬───────┘  └───────────────┘  │  │
│   │         │                 │                               │  │
│   │  ┌──────▼─────────────────▼──────────────────────────┐   │  │
│   │  │                   Controllers                      │   │  │
│   │  │  auth │ plans │ members │ trainers │ schedules     │   │  │
│   │  │  user │ admin                                      │   │  │
│   │  └──────────────────────────┬────────────────────────┘   │  │
│   └────────────────────────────┼────────────────────────────┘  │
└───────────────────────────────┼─────────────────────────────────┘
                                │ Mongoose ODM
┌───────────────────────────────┼─────────────────────────────────┐
│                    MongoDB Database               │              │
│                                                   ▼              │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │
│   │  users   │ │  plans   │ │ trainers │ │   schedules      │  │
│   └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │
│   ┌──────────────┐ ┌──────────┐ ┌──────────┐                   │
│   │subscriptions │ │ progress │ │ bookings │                   │
│   └──────────────┘ └──────────┘ └──────────┘                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Technology Stack

### Frontend

| Package | Version | Purpose |
|---------|---------|---------|
| React | 19.x | UI component framework |
| Vite | 7.x | Build tool & dev server |
| React Router DOM | 7.x | Client-side routing |
| Axios | 1.x | HTTP client with interceptors |
| Tailwind CSS | 3.x | Utility-first CSS framework |
| React Hot Toast | 2.x | Toast notifications |
| React Icons | 5.x | Icon library (FontAwesome set) |

### Backend

| Package | Version | Purpose |
|---------|---------|---------|
| Node.js | >= 18 | JavaScript runtime |
| Express | 4.x | REST API framework |
| Mongoose | 8.x | MongoDB ODM |
| MongoDB | — | NoSQL database |
| jsonwebtoken | 9.x | JWT creation & verification |
| bcryptjs | 2.x | Password hashing |
| Multer | 2.x | Multipart file upload handling |
| dotenv | 16.x | Environment variable loader |
| cors | 2.x | Cross-origin request handling |
| Nodemon | 3.x | Dev auto-restart |

---

## 4. Folder Structure

```
E:\Project\GYM\
│
├── my-react-app/                  ← Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── NavigationLoader.jsx
│   │   │   └── GymBackground.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── layouts/
│   │   │   ├── AdminLayout.jsx
│   │   │   └── UserLayout.jsx
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Plans.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── user/
│   │   │   │   ├── UserDashboard.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   ├── WorkoutSchedules.jsx
│   │   │   │   ├── PaymentHistory.jsx
│   │   │   │   ├── ProgressTracker.jsx
│   │   │   │   └── TrainerBooking.jsx
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ManageMembers.jsx
│   │   │       ├── ManagePlans.jsx
│   │   │       ├── ManageTrainers.jsx
│   │   │       ├── ManageSchedules.jsx
│   │   │       └── Subscriptions.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/                       ← Backend
    ├── src/
    │   ├── config/
    │   │   └── db.js
    │   ├── middleware/
    │   │   └── auth.middleware.js
    │   ├── models/
    │   │   ├── User.js
    │   │   ├── Plan.js
    │   │   ├── Trainer.js
    │   │   ├── Schedule.js
    │   │   ├── Subscription.js
    │   │   ├── Progress.js
    │   │   └── Booking.js
    │   ├── controllers/
    │   │   ├── auth.controller.js
    │   │   ├── plans.controller.js
    │   │   ├── members.controller.js
    │   │   ├── trainers.controller.js
    │   │   ├── schedules.controller.js
    │   │   ├── user.controller.js
    │   │   └── admin.controller.js
    │   ├── routes/
    │   │   ├── auth.routes.js
    │   │   ├── plans.routes.js
    │   │   ├── members.routes.js
    │   │   ├── trainers.routes.js
    │   │   ├── schedules.routes.js
    │   │   ├── user.routes.js
    │   │   └── admin.routes.js
    │   ├── seed.js
    │   └── server.js
    ├── uploads/
    └── package.json
```

---

## 5. Database Design

### Collections & Schema

---

#### `users`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `name` | String | required, max 50 | Full name |
| `email` | String | required, unique, lowercase | Login email |
| `password` | String | required, min 6, hashed | bcrypt hash |
| `role` | String | enum: admin/user | Access level |
| `phone` | String | — | Contact number |
| `gender` | String | enum: male/female/other | — |
| `dateOfBirth` | Date | — | — |
| `profileImage` | String | — | Upload path |
| `status` | String | enum: active/inactive/suspended | Account state |
| `currentPlan` | ObjectId | ref: Plan | Active plan |
| `subscriptionStart` | Date | — | Plan start |
| `subscriptionEnd` | Date | — | Plan expiry |
| `height` | Number | cm | Body metric |
| `weight` | Number | kg | Body metric |
| `fitnessGoal` | String | — | User goal |
| `createdAt` | Date | auto | — |

---

#### `plans`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `name` | String | required | Plan title |
| `description` | String | — | Details |
| `price` | Number | required, min 0 | Cost |
| `duration` | Number | required | Days (30/90/365) |
| `durationLabel` | String | enum | monthly/quarterly/semi-annual/annual/custom |
| `features` | [String] | — | Feature list |
| `isActive` | Boolean | default true | Visibility |
| `maxMembers` | Number | — | Cap (null = unlimited) |

---

#### `trainers`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `name` | String | required | Full name |
| `email` | String | required, unique | Contact |
| `phone` | String | — | Contact number |
| `specialization` | [String] | — | e.g. Cardio, Yoga |
| `experience` | Number | default 0 | Years |
| `bio` | String | — | About text |
| `profileImage` | String | — | Upload path |
| `schedule` | [ObjectId] | ref: Schedule | Assigned schedules |
| `status` | String | enum: active/inactive | — |
| `salary` | Number | — | Monthly salary |
| `hireDate` | Date | default now | — |
| `certifications` | [String] | — | Cert list |

---

#### `schedules`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `name` | String | required | Session name |
| `description` | String | — | Details |
| `trainer` | ObjectId | ref: Trainer, required | Assigned trainer |
| `day` | String | enum: Mon–Sun | Day of week |
| `time` | String | required | e.g. "7:00 AM" |
| `duration` | String | — | e.g. "60 min" |
| `level` | String | enum: Beginner/Intermediate/Advanced | — |
| `exercises` | [String] | — | Exercise list |
| `capacity` | Number | default 20 | Max members |
| `enrolledMembers` | [ObjectId] | ref: User | Enrolled members |
| `location` | String | — | Room/area |
| `isActive` | Boolean | default true | Visibility |
| `enrollmentCount` | virtual | — | enrolledMembers.length |

---

#### `subscriptions`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `member` | ObjectId | ref: User, required | Subscriber |
| `plan` | ObjectId | ref: Plan, required | Subscribed plan |
| `startDate` | Date | required | Start date |
| `endDate` | Date | required | Expiry date |
| `status` | String | enum: active/expired/cancelled/pending | Current state |
| `amountPaid` | Number | required | Payment amount |
| `paymentMethod` | String | enum: cash/card/bank_transfer/online | — |
| `notes` | String | — | Admin notes |
| `isExpired` | virtual | — | endDate < now |

---

#### `progress`

| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Primary key |
| `member` | ObjectId (ref: User) | Owner |
| `date` | Date | Log date |
| `weight` | Number | kg |
| `bodyFat` | Number | % |
| `chest` | Number | cm |
| `waist` | Number | cm |
| `hips` | Number | cm |
| `workoutName` | String | Workout session name |
| `duration` | Number | Minutes |
| `caloriesBurned` | Number | kcal |
| `notes` | String | Free notes |

---

#### `bookings`

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `_id` | ObjectId | auto | Primary key |
| `member` | ObjectId | ref: User | Booking member |
| `trainer` | ObjectId | ref: Trainer | Booked trainer |
| `date` | Date | required | Session date |
| `time` | String | required | e.g. "10:00 AM" |
| `duration` | Number | default 60 | Minutes |
| `type` | String | enum | personal_training/consultation/group_class |
| `status` | String | enum | pending/confirmed/cancelled/completed |
| `notes` | String | — | Member notes |

---

### Entity Relationship Diagram

```
┌───────────┐       ┌──────────────┐       ┌───────────┐
│   users   │──────▶│ subscriptions│◀──────│   plans   │
│           │  1:N  │              │  N:1  │           │
└─────┬─────┘       └──────────────┘       └───────────┘
      │
      │ 1:N          ┌───────────┐
      ├─────────────▶│ progress  │
      │              └───────────┘
      │
      │ 1:N          ┌───────────┐       ┌───────────┐
      └─────────────▶│ bookings  │◀──────│ trainers  │
                     └───────────┘  N:1  │           │
                                         └─────┬─────┘
                                               │
                                               │ N:M
                                         ┌─────▼─────┐
                                         │ schedules │
                                         └───────────┘
```

---

## 6. API Reference

**Base URL:** `http://localhost:5000/api`

Legend: 🔓 Public · 🔑 Authenticated · 👑 Admin only

---

### Auth — `/api/auth`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| POST | `/register` | 🔓 | `{ name, email, password, phone, gender }` | `{ token, user }` |
| POST | `/login` | 🔓 | `{ email, password }` | `{ token, user }` |
| GET | `/me` | 🔑 | — | `{ user }` |

---

### Plans — `/api/plans`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/` | 🔓 | — | `[Plan]` |
| GET | `/:id` | 🔓 | — | `Plan` |
| POST | `/` | 👑 | `{ name, price, duration, features, ... }` | `Plan` |
| PUT | `/:id` | 👑 | `{ ...fields }` | `Plan` |
| DELETE | `/:id` | 👑 | — | `{ message }` |

---

### Members — `/api/members`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/` | 👑 | — | `[User]` |
| GET | `/:id` | 👑 | — | `User` |
| PUT | `/:id` | 👑 | `{ ...fields }` | `User` |
| PUT | `/:id/plan` | 👑 | `{ planId, paymentMethod }` | `{ member, subscription }` |
| PUT | `/:id/status` | 👑 | `{ status }` | `User` |
| DELETE | `/:id` | 👑 | — | `{ message }` |

---

### Trainers — `/api/trainers`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/` | 🔓 | — | `[Trainer]` |
| GET | `/:id` | 🔓 | — | `Trainer` |
| POST | `/` | 👑 | `{ name, email, specialization, ... }` | `Trainer` |
| PUT | `/:id` | 👑 | `{ ...fields }` | `Trainer` |
| DELETE | `/:id` | 👑 | — | `{ message }` |

---

### Schedules — `/api/schedules`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/` | 🔓 | — | `[Schedule]` |
| GET | `/:id` | 🔓 | — | `Schedule` |
| POST | `/` | 👑 | `{ name, trainer, day, time, level, ... }` | `Schedule` |
| PUT | `/:id` | 👑 | `{ ...fields }` | `Schedule` |
| DELETE | `/:id` | 👑 | — | `{ message }` |

---

### User — `/api/user`

| Method | Endpoint | Access | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/profile` | 🔑 | — | `User` |
| PUT | `/profile` | 🔑 | `{ name, phone, height, weight, ... }` | `User` |
| POST | `/profile/photo` | 🔑 | `FormData (photo)` | `{ profileImage, user }` |
| GET | `/my-plan` | 🔑 | — | `{ plan, subscription }` |
| POST | `/subscribe` | 🔑 | `{ planId }` | `{ message, subscription }` |
| PUT | `/subscribe/cancel` | 🔑 | — | `{ message }` |
| GET | `/payment-history` | 🔑 | — | `[Subscription]` |
| GET | `/progress` | 🔑 | — | `[Progress]` |
| POST | `/progress` | 🔑 | `{ weight, bodyFat, workoutName, ... }` | `Progress` |
| DELETE | `/progress/:id` | 🔑 | — | `{ message }` |
| GET | `/trainers` | 🔑 | — | `[Trainer]` |
| GET | `/bookings` | 🔑 | — | `[Booking]` |
| POST | `/bookings` | 🔑 | `{ trainerId, date, time, type, notes }` | `Booking` |
| PUT | `/bookings/:id/cancel` | 🔑 | — | `{ message, booking }` |

---

### Admin — `/api/admin`

| Method | Endpoint | Access | Response |
|--------|----------|--------|----------|
| GET | `/stats` | 👑 | `{ totalMembers, activeMembers, totalTrainers, totalPlans, totalSchedules, monthlyRevenue, recentMembers }` |
| GET | `/subscriptions` | 👑 | `[Subscription]` |

---

## 7. Data Flow

### 7.1 User Registration Flow

```
Browser (Register.jsx)
        │
        │ POST /api/auth/register
        │ { name, email, phone, password, gender }
        ▼
Express Router → auth.controller.js → register()
        │
        ├── Validate input (name, email format, password length)
        ├── Check email uniqueness in DB
        ├── User.create() → bcrypt hashes password (pre-save hook)
        ├── signToken(user._id) → JWT
        │
        ▼
Response: { token, user }
        │
        ▼
AuthContext.login(user, token)
        ├── localStorage.setItem('gym_token', token)
        ├── localStorage.setItem('gym_user', JSON.stringify(user))
        └── navigate('/dashboard')
```

---

### 7.2 Login Flow

```
Browser (Login.jsx)
        │
        │ POST /api/auth/login
        │ { email, password }
        ▼
auth.controller.js → login()
        │
        ├── User.findOne({ email }).select('+password')
        ├── user.comparePassword(password) → bcrypt.compare()
        ├── Check account status (suspended → 403)
        ├── signToken(user._id) → JWT (signed with JWT_SECRET)
        │
        ▼
Response: { token, user }
        │
        ▼
AuthContext.login() → localStorage → navigate by role
        ├── role === 'admin' → /admin
        └── role === 'user'  → /dashboard
```

---

### 7.3 Authenticated API Request Flow

```
React Component (e.g. ManageMembers.jsx)
        │
        │ membersAPI.getAll()
        ▼
api.js (Axios instance)
        │
        ├── interceptors.request: attach Authorization: Bearer <token>
        │
        │ GET /api/members
        ▼
Express → auth.middleware.js → protect()
        │
        ├── Extract token from Authorization header
        ├── jwt.verify(token, JWT_SECRET) → decoded.id
        ├── User.findById(decoded.id).select('-password') → req.user
        │
        ▼
adminOnly()
        │
        ├── req.user.role === 'admin' → pass
        └── else → 403 Forbidden
        │
        ▼
members.controller.js → getAll()
        │
        ├── User.find({ role: 'user' }).populate('currentPlan')
        │
        ▼
Response: [User array]
        │
        ▼
React Component → setState → render table
```

---

### 7.4 Subscription Flow

```
Member clicks "Subscribe" (Plans.jsx or UserDashboard.jsx)
        │
        │ POST /api/user/subscribe { planId }
        ▼
user.controller.js → subscribePlan()
        │
        ├── Plan.findById(planId) → validate plan is active
        ├── Calculate endDate = startDate + plan.duration days
        ├── Cancel any existing active subscription
        ├── Subscription.create({ member, plan, startDate, endDate, amountPaid })
        ├── User.findByIdAndUpdate → set currentPlan, subscriptionStart, subscriptionEnd
        │
        ▼
Response: { message, subscription }
        │
        ▼
Frontend: toast success → refresh user plan display
```

---

### 7.5 Admin Assign Plan Flow

```
Admin (ManageMembers.jsx) → assign plan to member
        │
        │ PUT /api/members/:id/plan
        │ { planId, paymentMethod }
        ▼
members.controller.js → assignPlan()
        │
        ├── Plan.findById(planId)
        ├── Calculate endDate
        ├── Cancel existing active subscriptions for member
        ├── Subscription.create()
        ├── User.findByIdAndUpdate → set currentPlan & dates
        │
        ▼
Response: { member, subscription }
```

---

### 7.6 File Upload Flow (Profile Photo)

```
Member (Profile.jsx) → selects image file
        │
        │ POST /api/user/profile/photo
        │ FormData (multipart/form-data)
        ▼
multer middleware (user.routes.js)
        │
        ├── Validate file type (image/* only)
        ├── Validate file size (max 2MB)
        ├── Save to uploads/<userId>-<timestamp>.<ext>
        │
        ▼
user.controller.js → uploadPhoto()
        │
        ├── User.findByIdAndUpdate → profileImage = '/uploads/<filename>'
        │
        ▼
Response: { profileImage, user }
        │
        ▼
Frontend: update profile image src
```

---

### 7.7 Admin Dashboard Stats Flow

```
AdminDashboard.jsx → on mount
        │
        │ GET /api/admin/stats
        ▼
admin.controller.js → getStats()
        │
        ├── Promise.all([
        │     User.countDocuments({ role: 'user' }),          → totalMembers
        │     User.countDocuments({ role:'user',status:'active' }), → activeMembers
        │     Trainer.countDocuments({ status: 'active' }),   → totalTrainers
        │     Plan.countDocuments({ isActive: true }),        → totalPlans
        │     Schedule.countDocuments({ isActive: true }),    → totalSchedules
        │     User.find(...).limit(5)                         → recentMembers
        │   ])
        ├── Subscription.aggregate([
        │     $match createdAt >= startOfMonth,
        │     $group _id:null, total: $sum amountPaid
        │   ])                                                → monthlyRevenue
        │
        ▼
Response: { totalMembers, activeMembers, inactiveMembers,
            totalTrainers, totalPlans, totalSchedules,
            monthlyRevenue, recentMembers }
```

---

## 8. Authentication & Authorization

### JWT Token Lifecycle

```
Login / Register
      │
      ▼
JWT signed: jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn })
      │
      ▼
Stored: localStorage('gym_token')
      │
      ▼
Every API request: Authorization: Bearer <token>
      │
      ▼
protect() middleware verifies → attaches req.user
      │
      ▼
adminOnly() middleware checks req.user.role
```

### Token Verification on App Load

When the app loads, `AuthContext` checks `localStorage` for a saved token and calls `GET /api/auth/me` to validate it. If invalid or expired, localStorage is cleared and the user is logged out automatically.

```javascript
// AuthContext.jsx — on mount
const savedToken = localStorage.getItem('gym_token');
if (savedToken) {
  authAPI.me()
    .then(res => setUser(res.data.user))   // valid → restore session
    .catch(() => {
      localStorage.removeItem('gym_token'); // invalid → clear
      localStorage.removeItem('gym_user');
    });
}
```

### Middleware Chain

```
Request
  │
  ▼
protect()          → validates JWT, attaches req.user
  │
  ▼
adminOnly()        → checks req.user.role === 'admin'
  │
  ▼
Controller         → business logic
```

---

## 9. Frontend Architecture

### State Management

State is managed locally within components + global auth state via React Context API.

```
AuthContext (Global)
├── user        — logged-in user object
├── token       — JWT string
├── loading     — initial auth check flag
├── login()     — set user + token + localStorage
├── logout()    — clear user + token + localStorage
├── updateUser()— update user object in state
├── isAdmin()   — user.role === 'admin'
├── isUser()    — user.role === 'user'
└── isAuthenticated() — !!token
```

### API Service Layer (`services/api.js`)

A single Axios instance is created with:
- `baseURL` pointing to the backend
- Request interceptor that automatically injects `Authorization: Bearer <token>` from `localStorage` on every request

```
api.js
├── authAPI    → /auth/register, /auth/login, /auth/me
├── plansAPI   → /plans CRUD
├── membersAPI → /members CRUD + assignPlan + updateStatus
├── trainersAPI→ /trainers CRUD
├── schedulesAPI→/schedules CRUD
├── userAPI    → /user profile, subscription, progress, bookings
└── adminAPI   → /admin stats + subscriptions
```

### Routing Strategy

All routes are defined in `App.jsx` using React Router v7. Protected routes are wrapped in `<ProtectedRoute>`.

```
/ (public)
/plans (public)
/login (public)
/register (public)
/dashboard      → ProtectedRoute (user)
/profile        → ProtectedRoute (user)
/schedules      → ProtectedRoute (user)
/payment-history→ ProtectedRoute (user)
/progress       → ProtectedRoute (user)
/bookings       → ProtectedRoute (user)
/admin          → ProtectedRoute (adminOnly)
/admin/members  → ProtectedRoute (adminOnly)
/admin/plans    → ProtectedRoute (adminOnly)
/admin/trainers → ProtectedRoute (adminOnly)
/admin/schedules→ ProtectedRoute (adminOnly)
/admin/subscriptions → ProtectedRoute (adminOnly)
* → Navigate to /
```

### Layouts

| Layout | Used By | Structure |
|--------|---------|-----------|
| `AdminLayout` | All `/admin/*` pages | Fixed sidebar + main content area |
| `UserLayout` | All `/dashboard`, `/profile`, etc. | Top Navbar + content + Footer |
| None (standalone) | Login, Register | `GymBackground` wrapper only |

---

## 10. Component Hierarchy

```
<App>
 └── <AuthProvider>              ← Global auth context
      └── <BrowserRouter>
           ├── <Toaster />       ← Global toast notifications
           ├── <NavigationLoader />  ← Route-change overlay
           └── <Routes>
                ├── <Home />
                ├── <Plans />
                ├── <Login />
                │    └── <GymBackground>
                ├── <Register />
                │    └── <GymBackground>
                │
                ├── <ProtectedRoute>   ← Auth guard
                │    └── <UserLayout>
                │         ├── <Navbar />
                │         ├── <UserDashboard />
                │         │   (Profile, Schedules, etc.)
                │         └── <Footer />
                │
                └── <ProtectedRoute adminOnly>  ← Admin guard
                     └── <AdminLayout>
                          ├── Sidebar
                          └── <AdminDashboard />
                              (ManageMembers, ManagePlans, etc.)
```

---

## 11. Role-Based Access Control

### Access Matrix

| Resource | Public | Member | Admin |
|----------|--------|--------|-------|
| Home page | ✓ | ✓ | ✓ |
| View plans | ✓ | ✓ | ✓ |
| View trainers | ✓ | ✓ | ✓ |
| Register / Login | ✓ | — | — |
| Member dashboard | — | ✓ | — |
| Own profile | — | ✓ | — |
| Progress tracking | — | ✓ | — |
| Trainer booking | — | ✓ | — |
| Self-subscribe to plan | — | ✓ | — |
| Payment history (own) | — | ✓ | — |
| Admin dashboard | — | — | ✓ |
| Manage all members | — | — | ✓ |
| Manage plans (CRUD) | — | — | ✓ |
| Manage trainers (CRUD) | — | — | ✓ |
| Manage schedules (CRUD) | — | — | ✓ |
| Assign plans to members | — | — | ✓ |
| View all subscriptions | — | — | ✓ |
| View monthly revenue | — | — | ✓ |

### ProtectedRoute Logic

```javascript
// ProtectedRoute.jsx
if (loading)         → show spinner
if (!isAuthenticated) → redirect to /login (saves current path in state)
if (adminOnly && !isAdmin) → redirect to /dashboard
else                 → render children
```

---

## 12. Environment Configuration

### Frontend (`my-react-app/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ironforge_gym
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

---

## 13. Running the Project

### Prerequisites

- Node.js >= 18
- MongoDB running locally (or Atlas URI)
- npm

### Backend Setup

```bash
cd backend
npm install

# Create .env file (see section 12)

# Seed sample data (plans, trainers, admin user)
node src/seed.js

# Start development server
npm run dev
# → Server running on http://localhost:5000
```

**Seeded Admin Credentials:**
- Email: `admin@gym.com`
- Password: `admin123`

### Frontend Setup

```bash
cd my-react-app
npm install

# Start development server
npm run dev
# → App running on http://localhost:5173
```

### Production Build

```bash
cd my-react-app
npm run build
# Output in dist/
```

---

## Summary

| Item | Count |
|------|-------|
| Frontend pages | 14 |
| Reusable components | 6 |
| API endpoints | 30 |
| Database collections | 7 |
| Mongoose models | 7 |
| Backend controllers | 7 |
| Express route files | 7 |
| User roles | 2 (admin, user) |
| Protected routes | 12 |
| Public routes | 4 |
