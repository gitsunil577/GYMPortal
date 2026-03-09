import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaDumbbell, FaTachometerAlt, FaUsers, FaTags, FaUserTie,
  FaCalendarAlt, FaClipboardList, FaBars, FaTimes, FaSignOutAlt
} from 'react-icons/fa';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: FaTachometerAlt, exact: true },
  { to: '/admin/members', label: 'Members', icon: FaUsers },
  { to: '/admin/plans', label: 'Plans', icon: FaTags },
  { to: '/admin/trainers', label: 'Trainers', icon: FaUserTie },
  { to: '/admin/schedules', label: 'Schedules', icon: FaCalendarAlt },
  { to: '/admin/subscriptions', label: 'Subscriptions', icon: FaClipboardList },
];

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (item) =>
    item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-zinc-800">
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
          <FaDumbbell className="text-white text-sm" />
        </div>
        <div>
          <p className="text-white font-bold text-sm">IronForge Gym</p>
          <p className="text-zinc-500 text-xs">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className={isActive(item) ? 'sidebar-link-active' : 'sidebar-link'}
          >
            <item.icon className="text-sm flex-shrink-0" />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-zinc-500 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-950/30"
        >
          <FaSignOutAlt className="text-sm" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-zinc-950 border-r border-zinc-800 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-56 bg-zinc-950 border-r border-zinc-800 h-full z-10">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-800">
          <button onClick={() => setSidebarOpen(true)} className="text-zinc-400 hover:text-white">
            <FaBars size={20} />
          </button>
          <span className="text-white font-semibold text-sm">Admin Panel</span>
          <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-black p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
