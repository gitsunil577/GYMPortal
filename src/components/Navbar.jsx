import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaDumbbell, FaBars, FaTimes, FaUser, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

export default function Navbar() {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)}
      className={`text-sm font-medium transition-colors ${
        isActive(to) ? 'text-orange-500' : 'text-zinc-300 hover:text-white'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center group-hover:bg-orange-400 transition-colors">
              <FaDumbbell className="text-white text-sm" />
            </div>
            <span className="text-white font-bold text-lg">
              Iron<span className="text-orange-500">Forge</span> Gym
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLink('/', 'Home')}
            {navLink('/plans', 'Plans')}
            {isAuthenticated() && !isAdmin() && navLink('/dashboard', 'Dashboard')}
            {isAuthenticated() && !isAdmin() && navLink('/schedules', 'Schedules')}
            {isAuthenticated() && !isAdmin() && navLink('/progress', 'Progress')}
            {isAuthenticated() && !isAdmin() && navLink('/bookings', 'Trainers')}
            {isAuthenticated() && isAdmin() && navLink('/admin', 'Admin Panel')}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated() ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-medium">{user?.name}</span>
                  {isAdmin() && <span className="badge-active text-xs">Admin</span>}
                </div>
                {isAdmin() ? (
                  <Link to="/admin" className="btn-secondary btn-sm text-xs flex items-center gap-1.5">
                    <FaTachometerAlt className="text-xs" /> Panel
                  </Link>
                ) : (
                  <Link to="/profile" className="btn-secondary btn-sm text-xs flex items-center gap-1.5">
                    <FaUser className="text-xs" /> Profile
                  </Link>
                )}
                <button onClick={handleLogout} className="btn-danger btn-sm text-xs flex items-center gap-1.5">
                  <FaSignOutAlt className="text-xs" /> Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-secondary btn-sm">Login</Link>
                <Link to="/register" className="btn-primary btn-sm">Join Now</Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-zinc-300 hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 px-4 py-4 flex flex-col gap-3">
          {navLink('/', 'Home')}
          {navLink('/plans', 'Plans')}
          {isAuthenticated() && !isAdmin() && navLink('/dashboard', 'Dashboard')}
          {isAuthenticated() && !isAdmin() && navLink('/schedules', 'Schedules')}
          {isAuthenticated() && !isAdmin() && navLink('/progress', 'Progress')}
          {isAuthenticated() && !isAdmin() && navLink('/bookings', 'Trainers')}
          {isAuthenticated() && isAdmin() && navLink('/admin', 'Admin Panel')}
          <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2">
            {isAuthenticated() ? (
              <>
                <span className="text-sm text-zinc-400">Logged in as <span className="text-white font-medium">{user?.name}</span></span>
                <button onClick={handleLogout} className="btn-danger w-full text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary w-full text-center">Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full text-center">Join Now</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
