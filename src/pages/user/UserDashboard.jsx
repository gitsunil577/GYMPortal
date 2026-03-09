import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaDumbbell, FaCalendarAlt, FaCheckCircle, FaTimesCircle,
  FaArrowRight, FaFire, FaClock, FaUser, FaExclamationTriangle,
  FaChartLine, FaHistory, FaUserTie, FaTimes
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { userAPI, schedulesAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';
import toast from 'react-hot-toast';

const levelColors = {
  Beginner: 'badge-active',
  Intermediate: 'badge-pending',
  Advanced: 'bg-red-950 text-red-400 border border-red-800 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
};

export default function UserDashboard() {
  const { user } = useAuth();
  const [membership, setMembership] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    Promise.all([userAPI.getMyPlan(), schedulesAPI.getAll()])
      .then(([planRes, schedRes]) => {
        if (planRes.data.subscription) {
          const sub = planRes.data.subscription;
          const plan = planRes.data.plan;
          setMembership({
            plan: plan?.name || 'Unknown',
            duration: plan?.durationLabel || '',
            price: sub.amountPaid,
            status: sub.status === 'active' ? 'Active' : 'Expired',
            startDate: sub.startDate,
            endDate: sub.endDate,
            features: plan?.features || [],
          });
        }
        setSchedules(schedRes.data.slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const daysUntilExpiry = () => {
    if (!membership) return 0;
    const diff = new Date(membership.endDate) - new Date();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription?')) return;
    setCancelling(true);
    try {
      await userAPI.cancelSubscription();
      toast.success('Subscription cancelled.');
      setMembership(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel subscription.');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Expiry Notification Banner */}
        {membership && daysUntilExpiry() <= 7 && daysUntilExpiry() > 0 && (
          <div className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-3 mb-6">
            <FaExclamationTriangle className="text-yellow-400 flex-shrink-0" />
            <p className="text-yellow-300 text-sm flex-1">
              Your <span className="font-semibold">{membership.plan}</span> plan expires in{' '}
              <span className="font-bold">{daysUntilExpiry()} day{daysUntilExpiry() !== 1 ? 's' : ''}</span>.{' '}
              <Link to="/plans" className="underline hover:text-yellow-200">Renew now →</Link>
            </p>
          </div>
        )}
        {membership && daysUntilExpiry() === 0 && (
          <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-6">
            <FaTimesCircle className="text-red-400 flex-shrink-0" />
            <p className="text-red-300 text-sm flex-1">
              Your membership has <span className="font-bold">expired</span>.{' '}
              <Link to="/plans" className="underline hover:text-red-200">Browse plans →</Link>
            </p>
          </div>
        )}

        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, <span className="text-orange-500">{user?.name?.split(' ')[0]}</span>!
          </h1>
          <p className="text-zinc-400">Track your fitness journey and stay on top of your goals.</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="stat-card">
            <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaDumbbell className="text-orange-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs">Current Plan</p>
              <p className="text-white font-bold text-lg">{membership?.plan || 'None'}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              {membership?.status === 'Active'
                ? <FaCheckCircle className="text-green-500" />
                : <FaTimesCircle className="text-red-500" />}
            </div>
            <div>
              <p className="text-zinc-400 text-xs">Status</p>
              <p className={`font-bold text-lg ${membership?.status === 'Active' ? 'text-green-400' : 'text-red-400'}`}>
                {membership?.status || 'N/A'}
              </p>
            </div>
          </div>
          <div className="stat-card">
            <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaClock className="text-blue-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs">Days Left</p>
              <p className="text-white font-bold text-lg">{membership ? daysUntilExpiry() : '—'}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FaCalendarAlt className="text-purple-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs">Workouts/Week</p>
              <p className="text-white font-bold text-lg">{schedules.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Membership Card */}
          <div className="lg:col-span-1">
            <div className="card h-full">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">My Membership</h2>
                {membership && (
                  <span className={membership.status === 'Active' ? 'badge-active' : 'badge-expired'}>
                    {membership.status}
                  </span>
                )}
              </div>

              {membership ? (
                <>
                  <div className="bg-gradient-to-br from-orange-500/20 to-zinc-800 rounded-xl p-4 mb-4 border border-orange-500/20">
                    <p className="text-orange-400 text-sm font-medium capitalize">{membership.duration} Plan</p>
                    <p className="text-white font-black text-2xl">{membership.plan}</p>
                    <p className="text-zinc-400 text-sm">₹{membership.price}</p>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Start Date</span>
                      <span className="text-white">{new Date(membership.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">End Date</span>
                      <span className="text-white">{new Date(membership.endDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Days Remaining</span>
                      <span className={daysUntilExpiry() <= 7 ? 'text-red-400 font-medium' : 'text-white'}>
                        {daysUntilExpiry()} days
                      </span>
                    </div>
                  </div>

                  {membership.features.length > 0 && (
                    <div className="border-t border-zinc-800 pt-4">
                      <p className="text-zinc-400 text-xs mb-2 font-medium uppercase tracking-wider">Included Features</p>
                      <ul className="space-y-1.5">
                        {membership.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-zinc-300">
                            <FaCheckCircle className="text-orange-500 flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="border-t border-zinc-800 pt-4 flex gap-2 mt-2">
                    <Link to="/plans" className="flex-1 text-center text-xs py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium transition-colors">
                      Upgrade Plan
                    </Link>
                    <button
                      onClick={handleCancel}
                      disabled={cancelling}
                      className="flex-1 text-xs py-2 rounded-lg bg-zinc-800 hover:bg-red-900/40 text-red-400 hover:text-red-300 border border-zinc-700 hover:border-red-700 font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-1"
                    >
                      {cancelling ? <div className="w-3 h-3 border border-red-400 border-t-transparent rounded-full animate-spin" /> : <FaTimes className="text-xs" />}
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <FaDumbbell className="text-zinc-600 text-4xl mx-auto mb-3" />
                  <p className="text-zinc-400 text-sm mb-4">No active membership plan</p>
                  <Link to="/plans" className="btn-primary btn-sm">Browse Plans</Link>
                </div>
              )}
            </div>
          </div>

          {/* Workout Schedules */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">Workout Schedules</h2>
                <Link to="/schedules" className="text-orange-400 hover:text-orange-300 text-xs flex items-center gap-1">
                  View All <FaArrowRight className="text-xs" />
                </Link>
              </div>

              {schedules.length > 0 ? (
                <div className="space-y-3">
                  {schedules.map((s) => (
                    <div key={s._id} className="flex items-center gap-4 bg-zinc-800 rounded-xl p-4 hover:bg-zinc-700/50 transition-colors">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FaFire className="text-orange-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium text-sm">{s.name}</p>
                        <p className="text-zinc-400 text-xs mt-0.5">
                          {s.day} • {s.time} • {s.duration}
                          {s.trainer?.name && <span className="ml-1">• {s.trainer.name}</span>}
                        </p>
                      </div>
                      <span className={levelColors[s.level] || 'badge-pending'}>{s.level}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <FaCalendarAlt className="text-zinc-600 text-3xl mx-auto mb-2" />
                  <p className="text-zinc-400 text-sm">No schedules available yet</p>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Link to="/profile" className="card hover:border-orange-500/40 transition-all group flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-orange-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <FaUser className="text-zinc-400 group-hover:text-orange-500 transition-colors" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">My Profile</p>
                  <p className="text-zinc-500 text-xs">Personal details</p>
                </div>
              </Link>
              <Link to="/schedules" className="card hover:border-orange-500/40 transition-all group flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-orange-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <FaCalendarAlt className="text-zinc-400 group-hover:text-orange-500 transition-colors" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Schedules</p>
                  <p className="text-zinc-500 text-xs">View all workouts</p>
                </div>
              </Link>
              <Link to="/progress" className="card hover:border-orange-500/40 transition-all group flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-orange-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <FaChartLine className="text-zinc-400 group-hover:text-orange-500 transition-colors" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Progress</p>
                  <p className="text-zinc-500 text-xs">Track fitness logs</p>
                </div>
              </Link>
              <Link to="/bookings" className="card hover:border-orange-500/40 transition-all group flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-orange-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <FaUserTie className="text-zinc-400 group-hover:text-orange-500 transition-colors" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Book Trainer</p>
                  <p className="text-zinc-500 text-xs">Personal sessions</p>
                </div>
              </Link>
              <Link to="/payment-history" className="card hover:border-orange-500/40 transition-all group flex items-center gap-3 col-span-2">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-orange-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <FaHistory className="text-zinc-400 group-hover:text-orange-500 transition-colors" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Payment History</p>
                  <p className="text-zinc-500 text-xs">View all invoices & past subscriptions</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
