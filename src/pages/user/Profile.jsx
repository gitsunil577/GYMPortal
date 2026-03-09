import { useState, useEffect, useRef } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaSave, FaCamera } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { userAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const emptyForm = {
  name: '', email: '', phone: '', gender: '', address: '',
  weight: '', height: '', fitnessGoal: '',
};

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [planName, setPlanName] = useState(null);
  const [memberSince, setMemberSince] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    userAPI.getProfile()
      .then((res) => {
        const u = res.data;
        setForm({
          name: u.name || '',
          email: u.email || '',
          phone: u.phone || '',
          gender: u.gender || '',
          address: u.address || '',
          weight: u.weight || '',
          height: u.height || '',
          fitnessGoal: u.fitnessGoal || '',
        });
        setPlanName(u.currentPlan?.name || null);
        setProfileImage(u.profileImage || null);
        setMemberSince(u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null);
      })
      .catch(() => toast.error('Failed to load profile.'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file.'); return; }
    if (file.size > 2 * 1024 * 1024) { toast.error('Image must be under 2MB.'); return; }
    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append('photo', file);
      const res = await userAPI.uploadPhoto(fd);
      setProfileImage(res.data.profileImage);
      updateUser(res.data.user);
      toast.success('Profile photo updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await userAPI.updateProfile(form);
      updateUser(res.data);
      toast.success('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
        <p className="text-zinc-400 mb-8">Manage your personal information and fitness details</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Avatar Card */}
          <div className="card flex flex-col items-center text-center">
            <div className="relative mb-4">
              {profileImage ? (
                <img
                  src={`${API_URL}${profileImage}`}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover border-2 border-orange-500"
                />
              ) : (
                <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-4xl">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
              )}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingPhoto}
                className="absolute bottom-0 right-0 w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-50"
                title="Change photo"
              >
                {uploadingPhoto
                  ? <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin" />
                  : <FaCamera className="text-xs" />}
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </div>
            <h3 className="text-white font-bold text-lg">{user?.name}</h3>
            <p className="text-zinc-400 text-sm mb-1">{user?.email}</p>
            <span className="badge-active text-xs">Active Member</span>

            <div className="w-full border-t border-zinc-800 mt-5 pt-5 space-y-3 text-left">
              {memberSince && (
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Member Since</span>
                  <span className="text-white">{memberSince}</span>
                </div>
              )}
              {planName && (
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Plan</span>
                  <span className="text-orange-400 font-medium">{planName}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Role</span>
                <span className="text-white capitalize">{user?.role}</span>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold text-lg">Personal Information</h2>
              {!editing && (
                <button onClick={() => setEditing(true)} className="btn-secondary btn-sm">
                  Edit Profile
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" placeholder="John Doe" />
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" />
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" />
                </div>
                <div>
                  <label className="label">Gender</label>
                  <select name="gender" value={form.gender} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed">
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="label">Fitness Goal</label>
                  <select name="fitnessGoal" value={form.fitnessGoal} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed">
                    <option value="">Select...</option>
                    <option value="weight_loss">Weight Loss</option>
                    <option value="muscle_gain">Muscle Gain</option>
                    <option value="endurance">Endurance</option>
                    <option value="flexibility">Flexibility</option>
                    <option value="general_fitness">General Fitness</option>
                  </select>
                </div>
                <div>
                  <label className="label">Weight (kg)</label>
                  <input name="weight" type="number" value={form.weight} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" placeholder="70" />
                </div>
                <div>
                  <label className="label">Height (cm)</label>
                  <input name="height" type="number" value={form.height} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" placeholder="175" />
                </div>
              </div>

              <div>
                <label className="label">Address</label>
                <input name="address" value={form.address} onChange={handleChange} disabled={!editing} className="input-field disabled:opacity-50 disabled:cursor-not-allowed" />
              </div>

              {editing && (
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                    {saving ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : <FaSave className="text-sm" />}
                    Save Changes
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
