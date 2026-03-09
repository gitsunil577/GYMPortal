import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUsers, FaTags, FaUserTie, FaCalendarAlt, FaArrowRight,
  FaChartLine, FaCheckCircle, FaTimesCircle
} from 'react-icons/fa';
import { adminAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';

const statusBadge = (status) => {
  if (status === 'active') return 'badge-active';
  return 'badge-expired';
};

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getStats()
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  if (!stats) {
    return (
      <AdminLayout>
        <p className="text-red-400 text-center py-16">Failed to load dashboard data.</p>
      </AdminLayout>
    );
  }

  const statCards = [
    { label: 'Total Members', value: stats.totalMembers, icon: FaUsers, color: 'text-blue-400', bg: 'bg-blue-500/10', link: '/admin/members' },
    { label: 'Active Members', value: stats.activeMembers, icon: FaCheckCircle, color: 'text-green-400', bg: 'bg-green-500/10', link: '/admin/members' },
    { label: 'Inactive Members', value: stats.inactiveMembers, icon: FaTimesCircle, color: 'text-red-400', bg: 'bg-red-500/10', link: '/admin/members' },
    { label: 'Trainers', value: stats.totalTrainers, icon: FaUserTie, color: 'text-purple-400', bg: 'bg-purple-500/10', link: '/admin/trainers' },
    { label: 'Plans', value: stats.totalPlans, icon: FaTags, color: 'text-orange-400', bg: 'bg-orange-500/10', link: '/admin/plans' },
    { label: 'Monthly Revenue', value: `₹${stats.monthlyRevenue.toLocaleString()}`, icon: FaChartLine, color: 'text-yellow-400', bg: 'bg-yellow-500/10', link: '/admin/subscriptions' },
  ];

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
          <p className="text-zinc-400 text-sm">Overview of your gym operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {statCards.map((card) => (
            <Link key={card.label} to={card.link} className="stat-card hover:border-zinc-600 transition-all group">
              <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                <card.icon className={`${card.color} text-lg`} />
              </div>
              <div>
                <p className="text-zinc-400 text-xs">{card.label}</p>
                <p className="text-white font-bold text-xl">{card.value}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Active vs Inactive Bar */}
        {stats.totalMembers > 0 && (
          <div className="card mb-6">
            <h2 className="text-white font-semibold mb-4">Membership Overview</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-zinc-400">Active Members</span>
                  <span className="text-green-400 font-medium">{stats.activeMembers}</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-700"
                    style={{ width: `${(stats.activeMembers / stats.totalMembers) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-zinc-400">Inactive Members</span>
                  <span className="text-red-400 font-medium">{stats.inactiveMembers}</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-700"
                    style={{ width: `${(stats.inactiveMembers / stats.totalMembers) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Members */}
        {stats.recentMembers?.length > 0 && (
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-semibold">Recent Members</h2>
              <Link to="/admin/members" className="text-orange-400 hover:text-orange-300 text-xs flex items-center gap-1">
                View All <FaArrowRight className="text-xs" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="table-th">Member</th>
                    <th className="table-th hidden sm:table-cell">Plan</th>
                    <th className="table-th hidden md:table-cell">Joined</th>
                    <th className="table-th">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentMembers.map((m) => (
                    <tr key={m._id} className="table-row">
                      <td className="table-td">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {m.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{m.name}</p>
                            <p className="text-zinc-500 text-xs hidden sm:block">{m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td hidden sm:table-cell">
                        <span className="text-orange-400 font-medium">{m.currentPlan?.name || '—'}</span>
                      </td>
                      <td className="table-td hidden md:table-cell text-zinc-400">
                        {new Date(m.createdAt).toLocaleDateString()}
                      </td>
                      <td className="table-td">
                        <span className={statusBadge(m.status)}>{m.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            { to: '/admin/plans', label: 'Add Plan', icon: FaTags },
            { to: '/admin/trainers', label: 'Add Trainer', icon: FaUserTie },
            { to: '/admin/schedules', label: 'Add Schedule', icon: FaCalendarAlt },
            { to: '/admin/members', label: 'View Members', icon: FaUsers },
          ].map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="card hover:border-orange-500/40 transition-all text-center group py-4"
            >
              <action.icon className="text-zinc-400 group-hover:text-orange-500 text-xl mx-auto mb-2 transition-colors" />
              <p className="text-zinc-300 group-hover:text-white text-xs font-medium transition-colors">{action.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
