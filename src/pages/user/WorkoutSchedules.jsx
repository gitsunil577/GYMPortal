import { useState, useEffect } from 'react';
import { FaFire, FaDumbbell, FaClock, FaUserTie } from 'react-icons/fa';
import { schedulesAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const levelStyle = {
  Beginner: 'badge-active',
  Intermediate: 'badge-pending',
  Advanced: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-950 text-red-400 border border-red-800',
};

export default function WorkoutSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [filterLevel, setFilterLevel] = useState('All');

  useEffect(() => {
    schedulesAPI.getAll()
      .then((res) => setSchedules(res.data))
      .catch(() => setError('Failed to load schedules.'))
      .finally(() => setLoading(false));
  }, []);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const filtered = filterLevel === 'All' ? schedules : schedules.filter((s) => s.level === filterLevel);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <UserLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Workout Schedules</h1>
          <p className="text-zinc-400">Your weekly training program — stay consistent, stay strong.</p>
        </div>

        {/* Weekly Overview */}
        <div className="card mb-6">
          <h2 className="text-white font-semibold mb-4">Weekly Overview</h2>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const hasSchedule = schedules.some((s) => s.day === day);
              const isToday = day === today;
              return (
                <div
                  key={day}
                  className={`rounded-lg p-2 text-center text-xs transition-all ${
                    isToday
                      ? 'bg-orange-500 text-white'
                      : hasSchedule
                      ? 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                      : 'bg-zinc-900 text-zinc-600'
                  }`}
                >
                  <p className="font-medium">{day.slice(0, 3)}</p>
                  {hasSchedule && <div className={`w-1 h-1 rounded-full mx-auto mt-1 ${isToday ? 'bg-white' : 'bg-orange-500'}`} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => setFilterLevel(l)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filterLevel === l
                  ? 'bg-orange-500 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <p className="text-center text-red-400 py-16">{error}</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-zinc-400 py-16">No schedules found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((s) => (
              <div
                key={s._id}
                onClick={() => setSelected(selected?._id === s._id ? null : s)}
                className={`card cursor-pointer transition-all duration-200 hover:border-orange-500/40 ${
                  selected?._id === s._id ? 'border-orange-500' : ''
                } ${s.day === today ? 'ring-1 ring-orange-500/30' : ''}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FaFire className="text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">{s.name}</h3>
                      <p className="text-zinc-400 text-xs">{s.day}</p>
                    </div>
                  </div>
                  <span className={levelStyle[s.level] || 'badge-pending'}>{s.level}</span>
                </div>

                {s.description && (
                  <p className="text-zinc-400 text-xs mb-3 leading-relaxed">{s.description}</p>
                )}

                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  {s.time && (
                    <span className="flex items-center gap-1">
                      <FaClock className="text-orange-500" /> {s.time}
                    </span>
                  )}
                  {s.duration && (
                    <span className="flex items-center gap-1">
                      <FaDumbbell className="text-orange-500" /> {s.duration}
                    </span>
                  )}
                  {s.trainer?.name && (
                    <span className="flex items-center gap-1">
                      <FaUserTie className="text-orange-500" /> {s.trainer.name}
                    </span>
                  )}
                </div>

                {selected?._id === s._id && s.exercises?.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-zinc-800">
                    <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Exercises</p>
                    <ul className="space-y-1">
                      {s.exercises.map((ex, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                          <span className="w-4 h-4 bg-orange-500/20 text-orange-400 rounded flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {i + 1}
                          </span>
                          {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
}
