import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';

export default function Profile() {
  const { updateUser } = useAuth();
  const [profile, setProfile] = useState({ username: '', phone: '', avatar: '' });
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api.get('/users/me')
      .then(({ data }) => {
        if (active) setProfile({ username: data.username, phone: data.phone || '', avatar: data.avatar || '' });
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function handleProfileSave(e) {
    e.preventDefault();
    setProfileErr('');
    setProfileMsg('');
    try {
      const { data } = await api.put('/users/me', profile);
      updateUser({ id: data._id, username: data.username, email: data.email, avatar: data.avatar });
      setProfileMsg('Profile updated successfully');
    } catch (err) {
      setProfileErr(err.response?.data?.message || 'Failed to update profile');
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    setPwErr('');
    setPwMsg('');
    if (pwForm.newPassword !== pwForm.confirm) { setPwErr('Passwords do not match'); return; }
    if (pwForm.newPassword.length < 6) { setPwErr('Minimum 6 characters'); return; }
    try {
      await api.put('/users/me/password', { oldPassword: pwForm.oldPassword, newPassword: pwForm.newPassword });
      setPwMsg('Password changed successfully');
      setPwForm({ oldPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwErr(err.response?.data?.message || 'Failed to change password');
    }
  }

  if (loading) return <div className="flex justify-center items-center h-64 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Profile Settings</h1>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="font-semibold text-lg mb-4">Personal Information</h2>
        {profileMsg && <p className="text-green-600 text-sm mb-3">{profileMsg}</p>}
        {profileErr && <p className="text-red-500 text-sm mb-3">{profileErr}</p>}
        <form onSubmit={handleProfileSave} className="space-y-4">
          <InputField label="Username" value={profile.username}
            onChange={(e) => setProfile({ ...profile, username: e.target.value })} />
          <InputField label="Phone" value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="+237 6XX XXX XXX" />
          <InputField label="Avatar URL" value={profile.avatar}
            onChange={(e) => setProfile({ ...profile, avatar: e.target.value })} placeholder="https://..." />
          <button className="w-full bg-primary text-white rounded-lg py-2.5 font-semibold hover:bg-primary-dark">
            Save Profile
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="font-semibold text-lg mb-4">Change Password</h2>
        {pwMsg && <p className="text-green-600 text-sm mb-3">{pwMsg}</p>}
        {pwErr && <p className="text-red-500 text-sm mb-3">{pwErr}</p>}
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <InputField label="Current Password" type="password" value={pwForm.oldPassword}
            onChange={(e) => setPwForm({ ...pwForm, oldPassword: e.target.value })} />
          <InputField label="New Password" type="password" value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} />
          <InputField label="Confirm New Password" type="password" value={pwForm.confirm}
            onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} />
          <button className="w-full bg-primary text-white rounded-lg py-2.5 font-semibold hover:bg-primary-dark">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
