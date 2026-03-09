import { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { adminAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import toast from 'react-hot-toast';

export default function Subscriptions() {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    adminAPI.getSubscriptions()
      .then((res) => setSubs(res.data))
      .catch(() => toast.error('Failed to load subscriptions.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = subs.filter((s) => {
    const name = s.member?.name || '';
    const email = s.member?.email || '';
    const matchSearch = name.toLowerCase().includes(search.toLowerCase()) || email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || s.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const totalRevenue = subs.reduce((acc, s) => acc + (s.amountPaid || 0), 0);
  const activeCount = subs.filter((s) => s.status === 'active').length;
  const expiredCount = subs.filter((s) => s.status === 'expired').length;
  const cancelledCount = subs.filter((s) => s.status === 'cancelled').length;

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Subscriptions</h1>
            <p className="text-zinc-400 text-sm">Member subscription records and payment status</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, color: 'text-yellow-400' },
            { label: 'Active Plans', value: activeCount, color: 'text-green-400' },
            { label: 'Expired Plans', value: expiredCount, color: 'text-red-400' },
            { label: 'Cancelled', value: cancelledCount, color: 'text-orange-400' },
          ].map((card) => (
            <div key={card.label} className="card border-zinc-800">
              <p className="text-zinc-400 text-xs mb-1">{card.label}</p>
              <p className={`${card.color} font-bold text-2xl`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search member..." className="input-field pl-9" />
          </div>
          <div className="flex gap-2">
            {['All', 'Active', 'Expired', 'Cancelled'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${statusFilter === s ? 'bg-orange-500 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="card p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-zinc-800/50">
                  <tr>
                    <th className="table-th">Member</th>
                    <th className="table-th hidden sm:table-cell">Plan</th>
                    <th className="table-th hidden md:table-cell">Amount</th>
                    <th className="table-th hidden lg:table-cell">Period</th>
                    <th className="table-th">Status</th>
                    <th className="table-th hidden sm:table-cell">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="text-center text-zinc-500 py-10 text-sm">No subscriptions found</td></tr>
                  ) : filtered.map((s) => (
                    <tr key={s._id} className="table-row">
                      <td className="table-td">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {s.member?.name?.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{s.member?.name}</p>
                            <p className="text-zinc-500 text-xs hidden sm:block">{s.member?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td hidden sm:table-cell">
                        <span className="text-orange-400 font-medium text-sm">{s.plan?.name}</span>
                      </td>
                      <td className="table-td hidden md:table-cell">
                        <span className="text-white font-semibold">₹{s.amountPaid}</span>
                      </td>
                      <td className="table-td hidden lg:table-cell text-zinc-400 text-xs">
                        {new Date(s.startDate).toLocaleDateString()} – {new Date(s.endDate).toLocaleDateString()}
                      </td>
                      <td className="table-td">
                        <span className={s.status === 'active' ? 'badge-active' : 'badge-expired'}>{s.status}</span>
                      </td>
                      <td className="table-td hidden sm:table-cell">
                        <span className="text-zinc-400 text-sm capitalize">{s.paymentMethod}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-zinc-800 text-xs text-zinc-500">
              Showing {filtered.length} of {subs.length} subscriptions
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
