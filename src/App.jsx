import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavigationLoader from './components/NavigationLoader';

// Public
import Home from './pages/public/Home';
import Plans from './pages/public/Plans';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// User
import UserDashboard from './pages/user/UserDashboard';
import Profile from './pages/user/Profile';
import WorkoutSchedules from './pages/user/WorkoutSchedules';
import PaymentHistory from './pages/user/PaymentHistory';
import ProgressTracker from './pages/user/ProgressTracker';
import TrainerBooking from './pages/user/TrainerBooking';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageMembers from './pages/admin/ManageMembers';
import ManagePlans from './pages/admin/ManagePlans';
import ManageTrainers from './pages/admin/ManageTrainers';
import ManageSchedules from './pages/admin/ManageSchedules';
import Subscriptions from './pages/admin/Subscriptions';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1a1a1a', color: '#fff', border: '1px solid #333' },
            success: { iconTheme: { primary: '#f97316', secondary: '#fff' } },
          }}
        />
        <NavigationLoader />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User Protected */}
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/schedules" element={<ProtectedRoute><WorkoutSchedules /></ProtectedRoute>} />
          <Route path="/payment-history" element={<ProtectedRoute><PaymentHistory /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><ProgressTracker /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><TrainerBooking /></ProtectedRoute>} />

          {/* Admin Protected */}
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/members" element={<ProtectedRoute adminOnly><ManageMembers /></ProtectedRoute>} />
          <Route path="/admin/plans" element={<ProtectedRoute adminOnly><ManagePlans /></ProtectedRoute>} />
          <Route path="/admin/trainers" element={<ProtectedRoute adminOnly><ManageTrainers /></ProtectedRoute>} />
          <Route path="/admin/schedules" element={<ProtectedRoute adminOnly><ManageSchedules /></ProtectedRoute>} />
          <Route path="/admin/subscriptions" element={<ProtectedRoute adminOnly><Subscriptions /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
