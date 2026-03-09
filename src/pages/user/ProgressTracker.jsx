import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChartLine, FaPlus, FaTrash, FaArrowLeft, FaDumbbell, FaWeight } from 'react-icons/fa';
import { userAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';
import toast from 'react-hot-toast';

const emptyForm = {
  date: new Date().toISOString().split('T')[0],
  weight: '',
  bodyFat: '',
  chest: '',
  waist: '',
  hips: '',
  workoutName: '',
  duration: '',
  caloriesBurned: '',
  notes: '',
};

export default function ProgressTracker() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    userAPI.getProgress()
      .then((res) => setLogs(res.data))
      .catch(() => toast.error('Failed to load progress logs.'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date) { toast.error('Date is required'); return; }
    setSaving(true);
    try {
      const payload = Object.fromEntries(
        Object.entries(form).filter(([, v]) => v !== '' && v !== null)
      );
      const res = await userAPI.addProgress(payload);
      setLogs([res.data, ...logs]);
      setForm(emptyForm);
      setShowForm(false);
      toast.success('Progress logged!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save log.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this log?')) return;
    try {
      await userAPI.deleteProgress(id);
      setLogs(logs.filter((l) => l._id !== id));
      toast.success('Log deleted.');
    } catch {
      toast.error('Failed to delete log.');
    }
  };

  // Latest weight for trend
  const latestWeight = logs.find((l) => l.weight)?.weight;
  const totalWorkouts = logs.filter((l) => l.workoutName).length;
  const totalCalories = logs.reduce((sum, l) => sum + (l.caloriesBurned || 0), 0);

  return (
    <UserLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="text-zinc-400 hover:text-white transition-colors">
              <FaArrowLeft />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white">Progress Tracker</h1>
              <p className="text-zinc-400 text-sm">Log workouts and track your body measurements</p>
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <FaPlus className="text-xs" /> Log Entry
          </button>
        </div>

        {/* Stats */}
        {logs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="card text-center">
              <FaWeight className="text-orange-500 text-xl mx-auto mb-2" />
              <p className="text-zinc-400 text-xs mb-1">Latest Weight</p>
              <p className="text-white text-2xl font-black">{latestWeight ? `${latestWeight} kg` : '—'}</p>
            </div>
            <div className="card text-center">
              <FaDumbbell className="text-orange-500 text-xl mx-auto mb-2" />
              <p className="text-zinc-400 text-xs mb-1">Workouts Logged</p>
              <p className="text-white text-2xl font-black">{totalWorkouts}</p>
            </div>
            <div className="card text-center">
              <FaChartLine className="text-orange-500 text-xl mx-auto mb-2" />
              <p className="text-zinc-400 text-xs mb-1">Total Calories Burned</p>
              <p className="text-white text-2xl font-black">{totalCalories.toLocaleString()}</p>
            </div>
          </div>
        )}

        {/* Log Form */}
        {showForm && (
          <div className="card mb-8 border-orange-500/30">
            <h2 className="text-white font-semibold mb-5">New Progress Entry</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="label">Date *</label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} className="input-field" required />
                </div>
                <div>
                  <label className="label">Weight (kg)</label>
                  <input type="number" name="weight" value={form.weight} onChange={handleChange} className="input-field" placeholder="70" step="0.1" min="0" />
                </div>
                <div>
                  <label className="label">Body Fat (%)</label>
                  <input type="number" name="bodyFat" value={form.bodyFat} onChange={handleChange} className="input-field" placeholder="15" step="0.1" min="0" max="100" />
                </div>
                <div>
                  <label className="label">Calories Burned</label>
                  <input type="number" name="caloriesBurned" value={form.caloriesBurned} onChange={handleChange} className="input-field" placeholder="500" min="0" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="label">Chest (cm)</label>
                  <input type="number" name="chest" value={form.chest} onChange={handleChange} className="input-field" placeholder="95" />
                </div>
                <div>
                  <label className="label">Waist (cm)</label>
                  <input type="number" name="waist" value={form.waist} onChange={handleChange} className="input-field" placeholder="80" />
                </div>
                <div>
                  <label className="label">Hips (cm)</label>
                  <input type="number" name="hips" value={form.hips} onChange={handleChange} className="input-field" placeholder="95" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Workout Name</label>
                  <input type="text" name="workoutName" value={form.workoutName} onChange={handleChange} className="input-field" placeholder="e.g. Chest Day, HIIT" />
                </div>
                <div>
                  <label className="label">Duration (min)</label>
                  <input type="number" name="duration" value={form.duration} onChange={handleChange} className="input-field" placeholder="60" min="0" />
                </div>
              </div>

              <div>
                <label className="label">Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="input-field resize-none" placeholder="How did it go?" />
              </div>

              <div className="flex gap-3">
                <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                  {saving && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  Save Entry
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Logs */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : logs.length === 0 ? (
          <div className="card text-center py-16">
            <FaChartLine className="text-zinc-600 text-5xl mx-auto mb-4" />
            <p className="text-zinc-400 mb-4">No progress logs yet. Start tracking today!</p>
            <button onClick={() => setShowForm(true)} className="btn-primary">Log First Entry</button>
          </div>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log._id} className="card">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <p className="text-white font-semibold">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      {log.workoutName && (
                        <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full">
                          {log.workoutName}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {log.weight && <div><p className="text-zinc-500 text-xs">Weight</p><p className="text-zinc-200 text-sm font-medium">{log.weight} kg</p></div>}
                      {log.bodyFat && <div><p className="text-zinc-500 text-xs">Body Fat</p><p className="text-zinc-200 text-sm font-medium">{log.bodyFat}%</p></div>}
                      {log.duration && <div><p className="text-zinc-500 text-xs">Duration</p><p className="text-zinc-200 text-sm font-medium">{log.duration} min</p></div>}
                      {log.caloriesBurned && <div><p className="text-zinc-500 text-xs">Calories</p><p className="text-zinc-200 text-sm font-medium">{log.caloriesBurned} kcal</p></div>}
                      {log.chest && <div><p className="text-zinc-500 text-xs">Chest</p><p className="text-zinc-200 text-sm font-medium">{log.chest} cm</p></div>}
                      {log.waist && <div><p className="text-zinc-500 text-xs">Waist</p><p className="text-zinc-200 text-sm font-medium">{log.waist} cm</p></div>}
                      {log.hips && <div><p className="text-zinc-500 text-xs">Hips</p><p className="text-zinc-200 text-sm font-medium">{log.hips} cm</p></div>}
                    </div>
                    {log.notes && <p className="text-zinc-500 text-xs mt-3 italic">"{log.notes}"</p>}
                  </div>
                  <button
                    onClick={() => handleDelete(log._id)}
                    className="text-zinc-600 hover:text-red-400 transition-colors p-1 flex-shrink-0"
                    title="Delete log"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
}
