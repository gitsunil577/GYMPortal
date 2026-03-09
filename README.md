# Landmine Soft – Gym Management Website

**Assignment ID:** LMS-S3-202931
**Duration:** 1 Month
**Mode:** 100% Remote (Work From Home)

---

## Project Overview

A full-stack **Gym Management Web Application** with two roles:

- **Admin** – manages gym operations (members, plans, trainers, schedules)
- **User (Member)** – views gym details, membership plans, registers, and tracks fitness info

---

## Tech Stack

| Layer          | Technology                              |
| -------------- | --------------------------------------- |
| Frontend       | React.js (or HTML/CSS/JavaScript)       |
| Backend        | Node.js (or Java Spring Boot)           |
| Database       | MySQL (or MongoDB)                      |
| Authentication | JWT (or session-based)                  |
| API Style      | RESTful APIs                            |

---

## Features

### 1. Admin Panel

- **Admin Login** – Authentication required, secure access to admin routes
- **Membership Plan Management**
  - Add / Edit / Delete plans
  - Fields: Plan Name, Duration (Monthly / Quarterly / Yearly), Price, Features (Workout, Diet, Trainer access, etc.)
- **Member Management**
  - View all registered users
  - Assign membership plans to members
  - Update membership status (Active / Expired)
- **Trainer Management**
  - Add / Edit / Delete trainer profiles
  - Assign trainers to members *(optional)*
- **Workout Schedule Management**
  - Add workout plans (Beginner / Intermediate / Advanced)
- **Subscription Reporting**
  - View member subscriptions (basic reporting)

### 2. User (Member) Side

- **Home Page** – Gym details and overview
- **Membership Plans** – View available plans and pricing
- **Registration & Login** – User registration and authentication
- **My Plan** – View assigned membership plan
- **Workout Schedules** – View assigned/available workout schedules
- **Profile Page** – Basic personal details
- **Membership Status** – Display Active / Expired status

> **Note:** Payment gateway integration is optional. Dummy payment or manual activation by admin is acceptable.

---

## Mandatory Functional Requirements

- [ ] Role-based authentication (Admin / User)
- [ ] Clean and structured codebase
- [ ] API-based frontend-backend communication
- [ ] Input validation and basic error handling
- [ ] Secure access to admin routes

---

## Bonus Features (Optional)

- [ ] Attendance tracking
- [ ] BMI calculator
- [ ] Diet plan management
- [ ] Admin dashboard with stats
- [ ] Project deployment

---

## Deliverables

- [ ] Complete source code (Frontend + Backend)
- [ ] Database schema / SQL file
- [ ] This README file (project overview, setup instructions, feature list)
- [ ] Screenshots or screen recording of the working project
- [ ] GitHub repository link

---

## Evaluation Criteria

- Functional completeness
- Code quality and structure
- UI/UX and responsiveness
- Backend logic and security
- Database design
- Overall system stability

---

## Setup Instructions

> *(To be filled in as the project is built)*

### Prerequisites

- Node.js >= 18
- MySQL / MongoDB
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd gym-management

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=gym_db
JWT_SECRET=your_jwt_secret
```

### Running the App

```bash
# Start backend
cd backend
npm run dev

# Start frontend
cd frontend
npm start
```

---

## Notes

- Project must be developed independently
- External libraries/frameworks are allowed
- Copying from existing projects is strictly prohibited
