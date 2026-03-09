import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCheck, FaDumbbell, FaArrowRight } from 'react-icons/fa';
import { plansAPI, userAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import UserLayout from '../../layouts/UserLayout';
import toast from 'react-hot-toast';

const durationDisplay = {
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  'semi-annual': 'Semi-Annual',
  annual: 'Annual',
  custom: 'Custom',
};

const durationColors = {
  monthly: 'text-blue-400 bg-blue-950 border-blue-800',
  quarterly: 'text-purple-400 bg-purple-950 border-purple-800',
  annual: 'text-green-400 bg-green-950 border-green-800',
  'semi-annual': 'text-yellow-400 bg-yellow-950 border-yellow-800',
  custom: 'text-zinc-400 bg-zinc-800 border-zinc-700',
};

const priceSuffix = {
  monthly: '/mo',
  quarterly: '/qtr',
  'semi-annual': '/6mo',
  annual: '/yr',
  custom: '',
};

export default function Plans() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [purchasing, setPurchasing] = useState(null);

  useEffect(() => {
    plansAPI.getAll()
      .then((res) => setPlans(res.data))
      .catch(() => setError('Failed to load plans. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const handlePurchase = async (plan) => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    setPurchasing(plan._id);
    try {
      await userAPI.subscribe(plan._id);
      toast.success(`Successfully subscribed to ${plan.name}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Purchase failed. Please try again.');
    } finally {
      setPurchasing(null);
    }
  };

  const durations = ['All', ...new Set(plans.map((p) => p.durationLabel))];
  const filtered = filter === 'All' ? plans : plans.filter((p) => p.durationLabel === filter);

  return (
    <UserLayout>
      <div className="min-h-screen bg-black py-16">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-1.5 text-orange-400 text-sm font-medium mb-4">
              <FaDumbbell className="text-xs" /> Membership Plans
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Choose Your <span className="text-orange-500">Plan</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Flexible membership options designed to match your goals and lifestyle. Cancel anytime.
            </p>
          </div>

          {/* Filter */}
          {!loading && durations.length > 1 && (
            <div className="flex justify-center gap-2 mt-8 flex-wrap">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => setFilter(d)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === d
                      ? 'bg-orange-500 text-white'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {d === 'All' ? 'All' : durationDisplay[d] || d}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Plans Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : error ? (
            <p className="text-center text-red-400 py-16">{error}</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-zinc-400 py-16">No plans available.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {filtered.map((plan, idx) => {
                const isPopular = filtered.length > 1 && idx === 1;
                return (
                  <div
                    key={plan._id}
                    className={`relative rounded-xl border p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                      isPopular
                        ? 'bg-gradient-to-b from-orange-500/20 to-zinc-900 border-orange-500 shadow-lg shadow-orange-500/10'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                        MOST POPULAR
                      </div>
                    )}

                    <span className={`inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-medium border mb-4 ${durationColors[plan.durationLabel] || 'text-zinc-400 bg-zinc-800 border-zinc-700'}`}>
                      {durationDisplay[plan.durationLabel] || plan.durationLabel}
                    </span>

                    <h3 className="text-white font-bold text-xl mb-2">{plan.name}</h3>
                    {plan.description && (
                      <p className="text-zinc-400 text-xs leading-relaxed mb-5">{plan.description}</p>
                    )}

                    <div className="mb-6">
                      <span className="text-4xl font-black text-white">₹{plan.price}</span>
                      <span className="text-zinc-400 text-sm">{priceSuffix[plan.durationLabel] || ''}</span>
                    </div>

                    <ul className="space-y-2.5 mb-7 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                          <FaCheck className="text-orange-500 text-xs flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {isAuthenticated() ? (
                      <button
                        onClick={() => handlePurchase(plan)}
                        disabled={purchasing === plan._id}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed ${
                          isPopular
                            ? 'bg-orange-500 hover:bg-orange-600 text-white'
                            : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 hover:border-orange-500'
                        }`}
                      >
                        {purchasing === plan._id ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>Purchase Plan <FaArrowRight className="text-xs" /></>
                        )}
                      </button>
                    ) : (
                      <Link
                        to="/register"
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                          isPopular
                            ? 'bg-orange-500 hover:bg-orange-600 text-white'
                            : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 hover:border-orange-500'
                        }`}
                      >
                        Get Started <FaArrowRight className="text-xs" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* FAQ / Note */}
        <div className="max-w-3xl mx-auto px-4 mt-16 text-center">
          <div className="card">
            <h3 className="text-white font-semibold text-lg mb-2">Need a Custom Plan?</h3>
            <p className="text-zinc-400 text-sm mb-4">
              Contact our team for corporate memberships, group packages, or custom training programs.
            </p>
            <a href="mailto:info@ironforgegym.com" className="btn-primary btn-sm inline-flex">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
