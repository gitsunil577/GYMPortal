import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { plansAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

const durationOptions = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'semi-annual', label: 'Semi-Annual' },
  { value: 'annual', label: 'Annual' },
];

const durationColor = {
  monthly: 'text-blue-400',
  quarterly: 'text-purple-400',
  annual: 'text-green-400',
  'semi-annual': 'text-yellow-400',
};

const emptyForm = { name: '', durationLabel: 'monthly', price: '', features: '', description: '' };

export default function ManagePlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    plansAPI.getAll()
      .then((res) => setPlans(res.data))
      .catch(() => toast.error('Failed to load plans.'))
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setModalOpen(true); };
  const openEdit = (plan) => {
    setForm({
      name: plan.name,
      durationLabel: plan.durationLabel,
      price: plan.price,
      features: plan.features.join('\n'),
      description: plan.description || '',
    });
    setEditId(plan._id);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) { toast.error('Name and price are required'); return; }
    setSaving(true);
    try {
      const featuresArr = form.features.split('\n').map((f) => f.trim()).filter(Boolean);
      const durationDays = { monthly: 30, quarterly: 90, 'semi-annual': 180, annual: 365 };
      const payload = {
        name: form.name,
        durationLabel: form.durationLabel,
        duration: durationDays[form.durationLabel] || 30,
        price: Number(form.price),
        features: featuresArr,
        description: form.description,
      };
      if (editId) {
        const res = await plansAPI.update(editId, payload);
        setPlans((prev) => prev.map((p) => p._id === editId ? res.data : p));
        toast.success('Plan updated!');
      } else {
        const res = await plansAPI.create(payload);
        setPlans((prev) => [...prev, res.data]);
        toast.success('Plan created!');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await plansAPI.delete(deleteModal._id);
      setPlans((prev) => prev.filter((p) => p._id !== deleteModal._id));
      toast.success('Plan deleted');
    } catch {
      toast.error('Delete failed.');
    }
    setDeleteModal(null);
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Membership Plans</h1>
            <p className="text-zinc-400 text-sm">{plans.length} plans available</p>
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <FaPlus className="text-xs" /> Add Plan
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {plans.map((plan) => (
              <div key={plan._id} className="card flex flex-col hover:border-zinc-600 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                    <span className={`text-xs font-medium capitalize ${durationColor[plan.durationLabel] || 'text-zinc-400'}`}>
                      {plan.durationLabel}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(plan)} className="p-1.5 text-zinc-400 hover:text-orange-400 hover:bg-zinc-800 rounded transition-colors">
                      <FaEdit className="text-xs" />
                    </button>
                    <button onClick={() => setDeleteModal(plan)} className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded transition-colors">
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                </div>

                {plan.description && (
                  <p className="text-zinc-500 text-xs mb-3 leading-relaxed">{plan.description}</p>
                )}

                <p className="text-3xl font-black text-white mb-1">₹{plan.price}</p>
                <p className="text-zinc-500 text-xs mb-4">per {plan.durationLabel}</p>

                <ul className="space-y-1.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-zinc-300">
                      <FaCheck className="text-orange-500 flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>

                <div className="pt-3 mt-3 border-t border-zinc-800">
                  <span className="badge-active text-xs">Active</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Plan' : 'Add New Plan'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Plan Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="e.g. Pro" required />
            </div>
            <div>
              <label className="label">Duration *</label>
              <select value={form.durationLabel} onChange={(e) => setForm({ ...form, durationLabel: e.target.value })} className="input-field">
                {durationOptions.map((d) => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Price (USD) *</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" placeholder="59" min="0" required />
          </div>
          <div>
            <label className="label">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" placeholder="Short plan description" />
          </div>
          <div>
            <label className="label">Features (one per line) *</label>
            <textarea
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
              className="input-field resize-none"
              rows={5}
              placeholder={"Gym Access\nTrainer Consultation\nDiet Plan"}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaCheck />}
              {editId ? 'Update Plan' : 'Create Plan'}
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary px-5"><FaTimes /></button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Plan" size="sm">
        <p className="text-zinc-300 text-sm mb-5">
          Delete <span className="text-white font-semibold">"{deleteModal?.name}"</span>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={handleDelete} className="btn-danger flex-1">Delete</button>
          <button onClick={() => setDeleteModal(null)} className="btn-secondary flex-1">Cancel</button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
