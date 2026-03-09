import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { schedulesAPI, trainersAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const levels = ['Beginner', 'Intermediate', 'Advanced'];

const levelStyle = {
  Beginner: 'badge-active',
  Intermediate: 'badge-pending',
  Advanced: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-950 text-red-400 border border-red-800',
};

const emptyForm = { name: '', day: 'Monday', time: '', duration: '', level: 'Beginner', trainer: '', description: '', exercises: '' };

export default function ManageSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [filterDay, setFilterDay] = useState('All');

  useEffect(() => {
    Promise.all([schedulesAPI.getAll(), trainersAPI.getAll()])
      .then(([sRes, tRes]) => {
        setSchedules(sRes.data);
        setTrainers(tRes.data);
      })
      .catch(() => toast.error('Failed to load schedules.'))
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setModalOpen(true); };
  const openEdit = (s) => {
    setForm({
      name: s.name,
      day: s.day,
      time: s.time || '',
      duration: s.duration || '',
      level: s.level || 'Beginner',
      trainer: s.trainer?._id || '',
      description: s.description || '',
      exercises: Array.isArray(s.exercises) ? s.exercises.join('\n') : '',
    });
    setEditId(s._id);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name || !form.day) { toast.error('Name and day are required'); return; }
    if (!form.trainer) { toast.error('Please select a trainer'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        exercises: form.exercises.split('\n').map((ex) => ex.trim()).filter(Boolean),
      };
      if (editId) {
        const res = await schedulesAPI.update(editId, payload);
        setSchedules((prev) => prev.map((s) => s._id === editId ? res.data : s));
        toast.success('Schedule updated!');
      } else {
        const res = await schedulesAPI.create(payload);
        setSchedules((prev) => [...prev, res.data]);
        toast.success('Schedule added!');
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
      await schedulesAPI.delete(deleteModal._id);
      setSchedules((prev) => prev.filter((s) => s._id !== deleteModal._id));
      toast.success('Schedule removed');
    } catch {
      toast.error('Delete failed.');
    }
    setDeleteModal(null);
  };

  const filtered = filterDay === 'All' ? schedules : schedules.filter((s) => s.day === filterDay);

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Workout Schedules</h1>
            <p className="text-zinc-400 text-sm">{schedules.length} sessions per week</p>
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <FaPlus className="text-xs" /> Add Schedule
          </button>
        </div>

        {/* Day Filter */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {['All', ...days].map((d) => (
            <button
              key={d}
              onClick={() => setFilterDay(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterDay === d ? 'bg-orange-500 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {d === 'All' ? 'All Days' : d.slice(0, 3)}
            </button>
          ))}
        </div>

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
                    <th className="table-th">Session</th>
                    <th className="table-th hidden sm:table-cell">Day & Time</th>
                    <th className="table-th hidden md:table-cell">Trainer</th>
                    <th className="table-th">Level</th>
                    <th className="table-th hidden lg:table-cell">Duration</th>
                    <th className="table-th text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="text-center text-zinc-500 py-10 text-sm">No schedules found</td></tr>
                  ) : filtered.map((s) => (
                    <tr key={s._id} className="table-row">
                      <td className="table-td">
                        <p className="text-white font-medium text-sm">{s.name}</p>
                        <p className="text-zinc-500 text-xs mt-0.5 line-clamp-1">{s.description}</p>
                      </td>
                      <td className="table-td hidden sm:table-cell">
                        <p className="text-zinc-300 text-sm font-medium">{s.day}</p>
                        <p className="text-zinc-500 text-xs">{s.time}</p>
                      </td>
                      <td className="table-td hidden md:table-cell text-zinc-400 text-sm">
                        {s.trainer?.name || '—'}
                      </td>
                      <td className="table-td">
                        <span className={levelStyle[s.level] || 'badge-pending'}>{s.level}</span>
                      </td>
                      <td className="table-td hidden lg:table-cell text-zinc-400 text-sm">{s.duration}</td>
                      <td className="table-td text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEdit(s)} className="p-1.5 text-zinc-400 hover:text-orange-400 hover:bg-zinc-700 rounded transition-colors">
                            <FaEdit className="text-xs" />
                          </button>
                          <button onClick={() => setDeleteModal(s)} className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-700 rounded transition-colors">
                            <FaTrash className="text-xs" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Schedule' : 'Add Schedule'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="label">Session Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Full Body Strength" required />
            </div>
            <div>
              <label className="label">Day *</label>
              <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className="input-field">
                {days.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Time</label>
              <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-field" placeholder="7:00 AM" />
            </div>
            <div>
              <label className="label">Duration</label>
              <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="60 min" />
            </div>
            <div>
              <label className="label">Level</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input-field">
                {levels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="label">Trainer *</label>
              <select value={form.trainer} onChange={(e) => setForm({ ...form, trainer: e.target.value })} className="input-field" required>
                <option value="">Select trainer...</option>
                {trainers.map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" placeholder="Brief session description" />
          </div>
          <div>
            <label className="label">Exercises (one per line)</label>
            <textarea
              value={form.exercises}
              onChange={(e) => setForm({ ...form, exercises: e.target.value })}
              className="input-field resize-none"
              rows={4}
              placeholder={"Squats 3x12\nBench Press 3x10\nDeadlift 3x8"}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaCheck />}
              {editId ? 'Update' : 'Add Schedule'}
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary px-5"><FaTimes /></button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Remove Schedule" size="sm">
        <p className="text-zinc-300 text-sm mb-5">Remove <span className="text-white font-semibold">"{deleteModal?.name}"</span>?</p>
        <div className="flex gap-3">
          <button onClick={handleDelete} className="btn-danger flex-1">Remove</button>
          <button onClick={() => setDeleteModal(null)} className="btn-secondary flex-1">Cancel</button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
