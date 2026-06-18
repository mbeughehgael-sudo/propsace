import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import InputField from '../components/InputField';

const TYPES = ['Apartment', 'House', 'Studio'];

export default function CreateListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', price: '', city: '', country: '', type: 'Apartment', images: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) e.price = 'Valid price is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.country.trim()) e.country = 'Country is required';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    setApiError('');
    try {
      const images = form.images.split(',').map((s) => s.trim()).filter(Boolean);
      await api.post('/properties', { ...form, price: Number(form.price), images });
      navigate('/my-listings');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Create New Listing</h1>
      {apiError && <p className="bg-red-50 text-red-600 text-sm rounded p-3 mb-4">{apiError}</p>}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">
        <InputField label="Title" value={form.title} onChange={set('title')} error={errors.title} />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={set('description')}
            className={`border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary ${errors.description ? 'border-red-400' : 'border-gray-300'}`}
          />
          {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="Price ($)" type="number" value={form.price} onChange={set('price')} error={errors.price} />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Property Type</label>
            <select
              value={form.type} onChange={set('type')}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            >
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="City" value={form.city} onChange={set('city')} error={errors.city} />
          <InputField label="Country" value={form.country} onChange={set('country')} error={errors.country} />
        </div>
        <InputField label="Image URLs (comma-separated)" value={form.images} onChange={set('images')} placeholder="https://..." />
        <button disabled={loading}
          className="w-full bg-primary text-white rounded-lg py-2.5 font-semibold hover:bg-primary-dark disabled:opacity-60">
          {loading ? 'Publishing...' : 'Publish Listing'}
        </button>
      </form>
    </div>
  );
}
