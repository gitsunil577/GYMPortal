# IronForge Gym — Frontend

React.js frontend for the IronForge Gym Management System.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 + Vite | UI framework & build tool |
| React Router v7 | Client-side routing |
| Tailwind CSS v3 | Styling |
| Axios | HTTP client |
| React Hot Toast | Notifications |
| React Icons | Icon library |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx            # Top navigation bar
│   ├── Footer.jsx            # Page footer
│   ├── Modal.jsx             # Reusable modal dialog
│   ├── ProtectedRoute.jsx    # Auth guard for private routes
│   ├── NavigationLoader.jsx  # Page transition loading overlay
│   └── GymBackground.jsx    # Animated gym background (Login/Register)
├── context/
│   └── AuthContext.jsx       # Global auth state (JWT, login, logout, role)
├── layouts/
│   ├── AdminLayout.jsx       # Sidebar layout for admin pages
│   └── UserLayout.jsx        # Navbar + Footer layout for user pages
├── pages/
│   ├── public/
│   │   ├── Home.jsx
│   │   ├── Plans.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── user/
│   │   ├── UserDashboard.jsx
│   │   ├── Profile.jsx
│   │   ├── WorkoutSchedules.jsx
│   │   ├── PaymentHistory.jsx
│   │   ├── ProgressTracker.jsx
│   │   └── TrainerBooking.jsx
│   └── admin/
│       ├── AdminDashboard.jsx
│       ├── ManageMembers.jsx
│       ├── ManagePlans.jsx
│       ├── ManageTrainers.jsx
│       ├── ManageSchedules.jsx
│       └── Subscriptions.jsx
└── services/
    └── api.js                # Axios API client (all endpoint definitions)
```

---

## Routes

| Path | Access | Page |
|------|--------|------|
| `/` | Public | Home |
| `/plans` | Public | Membership Plans |
| `/login` | Public | Login |
| `/register` | Public | Register |
| `/dashboard` | User | User Dashboard |
| `/profile` | User | Profile |
| `/schedules` | User | Workout Schedules |
| `/payment-history` | User | Payment History |
| `/progress` | User | Progress Tracker |
| `/bookings` | User | Trainer Booking |
| `/admin` | Admin | Admin Dashboard |
| `/admin/members` | Admin | Manage Members |
| `/admin/plans` | Admin | Manage Plans |
| `/admin/trainers` | Admin | Manage Trainers |
| `/admin/schedules` | Admin | Manage Schedules |
| `/admin/subscriptions` | Admin | Subscriptions |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### Installation

```bash
cd my-react-app
npm install
```

### Environment

The API base URL is set in `src/services/api.js`. Default: `http://localhost:5000/api`.
Make sure the backend server is running before starting the frontend.

### Scripts

```bash
npm run dev       # Start dev server → http://localhost:5173
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## Design System

| Token | Value |
|-------|-------|
| Background | `zinc-950 / zinc-900 / black` |
| Accent | `orange-500` |
| Text | `white / zinc-400` |
| Component classes | `.btn-primary`, `.input-field`, `.card`, `.label` (in `index.css`) |

---

## Authentication

- JWT token stored in `localStorage` as `gym_token`
- User object stored as `gym_user`
- Roles: `admin` / `user`
- Protected routes handled by `ProtectedRoute.jsx`
