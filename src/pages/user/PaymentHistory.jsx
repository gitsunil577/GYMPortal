import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHistory, FaCheckCircle, FaTimesCircle, FaClock, FaArrowLeft, FaFileInvoice } from 'react-icons/fa';
import { userAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';

const statusStyle = {
  active:    'text-green-400 bg-green-950 border-green-800',
  expired:   'text-zinc-400 bg-zinc-800 border-zinc-700',
  cancelled: 'text-red-400 bg-red-950 border-red-800',
  pending:   'text-yellow-400 bg-yellow-950 border-yellow-800',
};

const StatusIcon = ({ status }) => {
  if (status === 'active') return <FaCheckCircle className="text-green-400" />;
  if (status === 'cancelled') return <FaTimesCircle className="text-red-400" />;
  return <FaClock className="text-zinc-400" />;
};

export default function PaymentHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getPaymentHistory()
      .then((res) => setHistory(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total = history.reduce((sum, s) => sum + (s.amountPaid || 0), 0);

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard" className="text-zinc-400 hover:text-white transition-colors">
            <FaArrowLeft />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Payment History</h1>
            <p className="text-zinc-400 text-sm">All your past and current subscriptions</p>
          </div>
        </div>

        {/* Summary */}
        {history.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="card text-center">
              <p className="text-zinc-400 text-xs mb-1">Total Paid</p>
              <p className="text-white text-2xl font-black">₹{total}</p>
            </div>
            <div className="card text-center">
              <p className="text-zinc-400 text-xs mb-1">Total Subscriptions</p>
              <p className="text-white text-2xl font-black">{history.length}</p>
            </div>
            <div className="card text-center">
              <p className="text-zinc-400 text-xs mb-1">Active Now</p>
              <p className="text-white text-2xl font-black">{history.filter(s => s.status === 'active').length}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : history.length === 0 ? (
          <div className="card text-center py-16">
            <FaFileInvoice className="text-zinc-600 text-5xl mx-auto mb-4" />
            <p className="text-zinc-400 mb-4">No payment history yet.</p>
            <Link to="/plans" className="btn-primary btn-sm">Browse Plans</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((sub) => (
              <div key={sub._id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <StatusIcon status={sub.status} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">{sub.plan?.name || 'Unknown Plan'}</p>
                      <p className="text-zinc-400 text-xs capitalize">{sub.plan?.durationLabel} plan</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-white font-bold text-lg">₹{sub.amountPaid}</p>
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs border font-medium ${statusStyle[sub.status] || statusStyle.expired}`}>
                      {sub.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-zinc-800">
                  <div>
                    <p className="text-zinc-500 text-xs">Start Date</p>
                    <p className="text-zinc-300 text-sm">{new Date(sub.startDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">End Date</p>
                    <p className="text-zinc-300 text-sm">{new Date(sub.endDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Payment Method</p>
                    <p className="text-zinc-300 text-sm capitalize">{sub.paymentMethod?.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Invoice Date</p>
                    <p className="text-zinc-300 text-sm">{new Date(sub.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
}
