import { useState, useEffect } from 'react';
import { FaSearch, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { membersAPI, plansAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

const statusLabel = (s) => {
  if (s === 'active') return 'Active';
  if (s === 'suspended') return 'Suspended';
  return 'Inactive';
};

const statusBadge = (s) => (s === 'active' ? 'badge-active' : 'badge-expired');

export default function ManageMembers() {
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editModal, setEditModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([membersAPI.getAll(), plansAPI.getAll()])
      .then(([mRes, pRes]) => {
        setMembers(mRes.data);
        setPlans(pRes.data);
      })
      .catch(() => toast.error('Failed to load members.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || m.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const handleEdit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { planId, ...rest } = editModal;
      // Update member fields
      const res = await membersAPI.update(editModal._id, {
        name: rest.name,
        email: rest.email,
        phone: rest.phone,
        gender: rest.gender,
        status: rest.status,
      });
      // Assign plan if changed
      if (planId && planId !== editModal.currentPlan?._id) {
        await membersAPI.assignPlan(editModal._id, { planId });
      }
      setMembers((prev) => prev.map((m) => m._id === editModal._id ? { ...res.data, currentPlan: plans.find((p) => p._id === planId) || res.data.currentPlan } : m));
      toast.success('Member updated!');
      setEditModal(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await membersAPI.delete(deleteModal._id);
      setMembers((prev) => prev.filter((m) => m._id !== deleteModal._id));
      toast.success('Member removed');
    } catch {
      toast.error('Delete failed.');
    }
    setDeleteModal(null);
  };

  const toggleStatus = async (member) => {
    const newStatus = member.status === 'active' ? 'inactive' : 'active';
    try {
      await membersAPI.updateStatus(member._id, { status: newStatus });
      setMembers((prev) => prev.map((m) => m._id === member._id ? { ...m, status: newStatus } : m));
      toast.success('Status updated');
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const openEdit = (m) => {
    setEditModal({
      ...m,
      planId: m.currentPlan?._id || '',
    });
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Members</h1>
            <p className="text-zinc-400 text-sm">
              {members.length} total • {members.filter((m) => m.status === 'active').length} active
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="input-field pl-9"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Active', 'Inactive'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === s ? 'bg-orange-500 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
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
                    <th className="table-th hidden md:table-cell">Phone</th>
                    <th className="table-th hidden sm:table-cell">Plan</th>
                    <th className="table-th hidden lg:table-cell">Joined</th>
                    <th className="table-th">Status</th>
                    <th className="table-th text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-zinc-500 py-10 text-sm">No members found</td>
                    </tr>
                  ) : filtered.map((m) => (
                    <tr key={m._id} className="table-row">
                      <td className="table-td">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {m.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{m.name}</p>
                            <p className="text-zinc-500 text-xs">{m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td hidden md:table-cell text-zinc-400">{m.phone || '—'}</td>
                      <td className="table-td hidden sm:table-cell">
                        <span className="text-orange-400 font-medium text-sm">{m.currentPlan?.name || '—'}</span>
                      </td>
                      <td className="table-td hidden lg:table-cell text-zinc-400">
                        {new Date(m.createdAt).toLocaleDateString()}
                      </td>
                      <td className="table-td">
                        <button
                          onClick={() => toggleStatus(m)}
                          className={`${statusBadge(m.status)} cursor-pointer hover:opacity-80 transition-opacity`}
                        >
                          {statusLabel(m.status)}
                        </button>
                      </td>
                      <td className="table-td text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEdit(m)} className="p-1.5 text-zinc-400 hover:text-orange-400 hover:bg-zinc-700 rounded transition-colors">
                            <FaEdit className="text-xs" />
                          </button>
                          <button onClick={() => setDeleteModal(m)} className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-700 rounded transition-colors">
                            <FaTrash className="text-xs" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length > 0 && (
              <div className="px-4 py-3 border-t border-zinc-800 text-xs text-zinc-500">
                Showing {filtered.length} of {members.length} members
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal isOpen={!!editModal} onClose={() => setEditModal(null)} title="Edit Member">
        {editModal && (
          <form onSubmit={handleEdit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Full Name</label>
                <input value={editModal.name} onChange={(e) => setEditModal({ ...editModal, name: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="label">Email</label>
                <input type="email" value={editModal.email} onChange={(e) => setEditModal({ ...editModal, email: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="label">Phone</label>
                <input value={editModal.phone || ''} onChange={(e) => setEditModal({ ...editModal, phone: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Gender</label>
                <select value={editModal.gender || ''} onChange={(e) => setEditModal({ ...editModal, gender: e.target.value })} className="input-field">
                  <option value="">Select...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select value={editModal.status} onChange={(e) => setEditModal({ ...editModal, status: e.target.value })} className="input-field">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
              <div>
                <label className="label">Assign Plan</label>
                <select value={editModal.planId || ''} onChange={(e) => setEditModal({ ...editModal, planId: e.target.value })} className="input-field">
                  <option value="">No Plan</option>
                  {plans.map((p) => (
                    <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaCheck />}
                Save Changes
              </button>
              <button type="button" onClick={() => setEditModal(null)} className="btn-secondary px-5"><FaTimes /></button>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Remove Member" size="sm">
        <p className="text-zinc-300 text-sm mb-5">
          Remove <span className="text-white font-semibold">{deleteModal?.name}</span> from the system? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={handleDelete} className="btn-danger flex-1">Remove</button>
          <button onClick={() => setDeleteModal(null)} className="btn-secondary flex-1">Cancel</button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
