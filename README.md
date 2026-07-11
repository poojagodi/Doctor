# Prescripto - Doctor Appointment Booking Platform

Prescripto is a full-stack web application designed to streamline healthcare scheduling. The platform features three distinct user workflows managed through a unified system architecture: an intuitive Patient portal, a dedicated Doctor workspace, and a centralized Admin dashboard.

## 🚀 Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS
- **Admin Panel:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JSON Web Tokens (JWT)

## 📌 Key Features

### 👤 Patient Portal
- Secure user registration, login, and profile tracking.
- Interactive doctor browsing filtered by specialization.
- Instant appointment scheduling with real-time availability tracking.
- User dashboard to view, manage, or cancel upcoming bookings.

### 🩺 Doctor Workspace
- Secure portal to manage availability slots.
- Real-time appointment tracking and patient queue management.
- Earnings overview and appointment history dashboard.

### ⚙️ Admin Dashboard
- Centralized panel to add, update, and manage doctor profiles.
- System-wide booking monitoring and user management.
- Financial overview and platform metric tracking.

## 🛠️ Project Structure

```text
├── frontend/      # Patient portal built with React + Vite + Tailwind CSS (Port 5173)
├── admin/         # Admin & Doctor management dashboard with React + Vite (Port 5174)
└── backend/        # Express.js REST API server connected to MongoDB Atlas
```

## ⚙️ Setup and Installation

### Prerequisites
- Node.js installed locally.
- MongoDB Atlas account and cluster setup.

### 1. Clone the Repository
```bash
git clone https://github.com
cd prescripto
```

### 2. Configure Environment Variables
Create a `.env` file in the `backend/` directory and add your configurations:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 3. Install Dependencies and Run

#### Start Backend Server
```bash
cd backend
npm install
npm start
```

#### Start Frontend Client
```bash
cd ../frontend
npm install
npm run dev
```

#### Start Admin Panel
```bash
cd ../admin
npm install
npm run dev
```

## 🔐 Security & Architecture
- **Authentication:** Secured endpoints using JWT cookies/headers.
- **Access Control:** Implemented Role-Based Access Control (RBAC) middleware to protect sensitive Admin and Doctor data routes.
- **Database Architecture:** Optimized document schema in MongoDB for conflict-free, real-time appointment booking slots.
