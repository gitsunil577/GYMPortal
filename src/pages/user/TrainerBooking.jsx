import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserTie, FaArrowLeft, FaCalendarAlt, FaClock, FaEnvelope,
  FaPhone, FaStar, FaTimes, FaPlus, FaCheckCircle
} from 'react-icons/fa';
import { userAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';
import toast from 'react-hot-toast';

const sessionTypes = [
  { value: 'personal_training', label: 'Personal Training' },
  { value: 'consultation', label: 'Consultation' },
  { value: 'group_class', label: 'Group Class' },
];

const statusStyle = {
  pending:   'text-yellow-400 bg-yellow-950 border-yellow-800',
  confirmed: 'text-green-400 bg-green-950 border-green-800',
  cancelled: 'text-red-400 bg-red-950 border-red-800',
  completed: 'text-blue-400 bg-blue-950 border-blue-800',
};

const emptyForm = {
  trainerId: '',
  date: '',
  time: '',
  duration: '60',
  type: 'personal_training',
  notes: '',
};

export default function TrainerBooking() {
  const [trainers, setTrainers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('trainers'); // 'trainers' | 'bookings'

  useEffect(() => {
    Promise.all([userAPI.getTrainers(), userAPI.getMyBookings()])
      .then(([tRes, bRes]) => {
        setTrainers(tRes.data);
        setBookings(bRes.data);
      })
      .catch(() => toast.error('Failed to load data.'))
      .finally(() => setLoading(false));
  }, []);

  const openBooking = (trainer) => {
    setSelectedTrainer(trainer);
    setForm({ ...emptyForm, trainerId: trainer._id });
    setShowForm(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.time) { toast.error('Date and time are required'); return; }
    setSaving(true);
    try {
      const res = await userAPI.createBooking(form);
      setBookings([res.data, ...bookings]);
      setShowForm(false);
      setForm(emptyForm);
      setTab('bookings');
      toast.success(`Session booked with ${res.data.trainer?.name}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await userAPI.cancelBooking(id);
      setBookings(bookings.map((b) => b._id === id ? { ...b, status: 'cancelled' } : b));
      toast.success('Booking cancelled.');
    } catch {
      toast.error('Failed to cancel booking.');
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <UserLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard" className="text-zinc-400 hover:text-white transition-colors">
            <FaArrowLeft />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Trainer Booking</h1>
            <p className="text-zinc-400 text-sm">Book personal sessions with our certified trainers</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['trainers', 'bookings'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                tab === t ? 'bg-orange-500 text-white' : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
              }`}
            >
              {t === 'bookings' ? `My Bookings (${bookings.length})` : 'Our Trainers'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : tab === 'trainers' ? (
          <>
            {trainers.length === 0 ? (
              <div className="card text-center py-16">
                <FaUserTie className="text-zinc-600 text-5xl mx-auto mb-4" />
                <p className="text-zinc-400">No trainers available at the moment.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {trainers.map((trainer) => (
                  <div key={trainer._id} className="card flex flex-col">
                    {/* Avatar */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-2xl flex-shrink-0">
                        {trainer.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-white font-bold">{trainer.name}</h3>
                        <p className="text-zinc-400 text-xs flex items-center gap-1">
                          <FaStar className="text-yellow-400 text-xs" />
                          {trainer.experience} yrs experience
                        </p>
                      </div>
                    </div>

                    {/* Specializations */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {trainer.specialization?.map((s) => (
                        <span key={s} className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>

                    {trainer.bio && (
                      <p className="text-zinc-400 text-xs leading-relaxed mb-4 flex-1">{trainer.bio}</p>
                    )}

                    <div className="space-y-1 mb-4">
                      {trainer.email && (
                        <p className="text-zinc-500 text-xs flex items-center gap-2">
                          <FaEnvelope className="text-orange-500" /> {trainer.email}
                        </p>
                      )}
                      {trainer.phone && (
                        <p className="text-zinc-500 text-xs flex items-center gap-2">
                          <FaPhone className="text-orange-500" /> {trainer.phone}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => openBooking(trainer)}
                      className="btn-primary w-full text-sm flex items-center justify-center gap-2 mt-auto"
                    >
                      <FaPlus className="text-xs" /> Book Session
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {bookings.length === 0 ? (
              <div className="card text-center py-16">
                <FaCalendarAlt className="text-zinc-600 text-5xl mx-auto mb-4" />
                <p className="text-zinc-400 mb-4">No bookings yet.</p>
                <button onClick={() => setTab('trainers')} className="btn-primary btn-sm">Browse Trainers</button>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b._id} className="card">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <FaUserTie className="text-orange-500" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{b.trainer?.name}</p>
                          <p className="text-zinc-400 text-xs capitalize">{b.type?.replace('_', ' ')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs border font-medium ${statusStyle[b.status]}`}>
                          {b.status}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-zinc-800">
                      <div>
                        <p className="text-zinc-500 text-xs flex items-center gap-1"><FaCalendarAlt className="text-orange-500" /> Date</p>
                        <p className="text-zinc-300 text-sm">{new Date(b.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-xs flex items-center gap-1"><FaClock className="text-orange-500" /> Time</p>
                        <p className="text-zinc-300 text-sm">{b.time}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-xs">Duration</p>
                        <p className="text-zinc-300 text-sm">{b.duration} min</p>
                      </div>
                      <div>
                        {b.status === 'pending' && (
                          <button
                            onClick={() => handleCancelBooking(b._id)}
                            className="text-xs text-red-400 hover:text-red-300 border border-red-900 hover:border-red-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 mt-1"
                          >
                            <FaTimes className="text-xs" /> Cancel
                          </button>
                        )}
                        {b.status === 'confirmed' && (
                          <span className="text-xs text-green-400 flex items-center gap-1 mt-1">
                            <FaCheckCircle /> Confirmed
                          </span>
                        )}
                      </div>
                    </div>
                    {b.notes && <p className="text-zinc-500 text-xs mt-2 italic">Note: "{b.notes}"</p>}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Booking Form Modal */}
        {showForm && selectedTrainer && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-white font-bold text-lg">Book Session</h2>
                  <p className="text-zinc-400 text-sm">with {selectedTrainer.name}</p>
                </div>
                <button onClick={() => setShowForm(false)} className="text-zinc-500 hover:text-white transition-colors">
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Session Type</label>
                  <select name="type" value={form.type} onChange={handleChange} className="input-field">
                    {sessionTypes.map((st) => (
                      <option key={st.value} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Date *</label>
                    <input type="date" name="date" value={form.date} onChange={handleChange} min={minDate} className="input-field" required />
                  </div>
                  <div>
                    <label className="label">Time *</label>
                    <input type="time" name="time" value={form.time} onChange={handleChange} className="input-field" required />
                  </div>
                </div>
                <div>
                  <label className="label">Duration (minutes)</label>
                  <select name="duration" value={form.duration} onChange={handleChange} className="input-field">
                    <option value="30">30 min</option>
                    <option value="60">60 min</option>
                    <option value="90">90 min</option>
                    <option value="120">120 min</option>
                  </select>
                </div>
                <div>
                  <label className="label">Notes (optional)</label>
                  <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="input-field resize-none" placeholder="Any specific goals or requirements?" />
                </div>
                <div className="flex gap-3 pt-1">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
                    {saving && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    Confirm Booking
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </UserLayout>
  );
}
