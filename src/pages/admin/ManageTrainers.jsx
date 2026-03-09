import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { trainersAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

const specializationOptions = [
  'Strength Training', 'HIIT & Cardio', 'Yoga & Flexibility',
  'Nutrition & Weight Loss', 'Bodybuilding', 'CrossFit', 'Pilates', 'Sports Performance',
];

const emptyForm = { name: '', email: '', phone: '', specialization: '', experience: '', bio: '', status: 'active' };

export default function ManageTrainers() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    trainersAPI.getAll()
      .then((res) => setTrainers(res.data))
      .catch(() => toast.error('Failed to load trainers.'))
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setModalOpen(true); };
  const openEdit = (t) => {
    setForm({
      name: t.name,
      email: t.email,
      phone: t.phone || '',
      specialization: Array.isArray(t.specialization) ? t.specialization.join(', ') : t.specialization,
      experience: t.experience || '',
      bio: t.bio || '',
      status: t.status,
    });
    setEditId(t._id);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) { toast.error('Name and email are required'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        specialization: form.specialization.split(',').map((s) => s.trim()).filter(Boolean),
        experience: Number(form.experience) || 0,
      };
      if (editId) {
        const res = await trainersAPI.update(editId, payload);
        setTrainers((prev) => prev.map((t) => t._id === editId ? res.data : t));
        toast.success('Trainer updated!');
      } else {
        const res = await trainersAPI.create(payload);
        setTrainers((prev) => [...prev, res.data]);
        toast.success('Trainer added!');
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
      await trainersAPI.delete(deleteModal._id);
      setTrainers((prev) => prev.filter((t) => t._id !== deleteModal._id));
      toast.success('Trainer removed');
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
            <h1 className="text-2xl font-bold text-white mb-1">Trainers</h1>
            <p className="text-zinc-400 text-sm">{trainers.length} trainers on staff</p>
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <FaPlus className="text-xs" /> Add Trainer
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {trainers.map((t) => (
              <div key={t._id} className="card hover:border-zinc-600 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{t.name}</h3>
                      <p className="text-orange-400 text-xs">
                        {Array.isArray(t.specialization) ? t.specialization.join(', ') : t.specialization}
                      </p>
                    </div>
                  </div>
                  <span className={t.status === 'active' ? 'badge-active' : 'badge-expired'}>{t.status}</span>
                </div>

                {t.bio && <p className="text-zinc-400 text-xs leading-relaxed mb-4">{t.bio}</p>}

                <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                  <div>
                    <p className="text-zinc-500 text-xs">Experience</p>
                    <p className="text-white font-medium">{t.experience} yrs</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-zinc-500 text-xs">Email</p>
                    <p className="text-zinc-300 text-xs">{t.email}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-zinc-800">
                  <button onClick={() => openEdit(t)} className="btn-secondary btn-sm flex-1 flex items-center justify-center gap-1.5 text-xs">
                    <FaEdit className="text-xs" /> Edit
                  </button>
                  <button onClick={() => setDeleteModal(t)} className="btn-danger btn-sm px-3">
                    <FaTrash className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Trainer' : 'Add Trainer'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Full Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="John Smith" required />
            </div>
            <div>
              <label className="label">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="trainer@gym.com" required />
            </div>
            <div>
              <label className="label">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+1-555-0000" />
            </div>
            <div>
              <label className="label">Experience (years)</label>
              <input type="number" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="input-field" placeholder="3" min="0" />
            </div>
            <div className="col-span-2">
              <label className="label">Specialization (comma-separated)</label>
              <input value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="input-field" placeholder="Strength Training, CrossFit" />
            </div>
            <div className="col-span-2">
              <label className="label">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-field">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="input-field resize-none" rows={3} placeholder="Brief description of trainer's background..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaCheck />}
              {editId ? 'Update' : 'Add Trainer'}
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary px-5"><FaTimes /></button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Remove Trainer" size="sm">
        <p className="text-zinc-300 text-sm mb-5">Remove <span className="text-white font-semibold">{deleteModal?.name}</span>? This cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={handleDelete} className="btn-danger flex-1">Remove</button>
          <button onClick={() => setDeleteModal(null)} className="btn-secondary flex-1">Cancel</button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
