import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import PropertyCard from '../components/PropertyCard';

export default function MyListings() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api.get('/properties/mine')
      .then(({ data }) => { if (active) setProperties(data); })
      .catch(() => { if (active) setError('Failed to load your listings.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function handleDelete(id) {
    if (!confirm('Delete this property?')) return;
    await api.delete(`/properties/${id}`);
    setProperties((prev) => prev.filter((p) => p._id !== id));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Listings</h1>
        <button
          onClick={() => navigate('/listings/new')}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark text-sm font-semibold"
        >
          + New Listing
        </button>
      </div>
      {loading && <div className="flex justify-center items-center h-48 text-gray-400">Loading...</div>}
      {!loading && error && <div className="bg-red-50 text-red-600 rounded-lg p-4">{error}</div>}
      {!loading && !error && properties.length === 0 && (
        <div className="flex flex-col items-center justify-center h-48 text-gray-400">
          <p className="text-lg">No listings yet</p>
          <p className="text-sm mt-1">Create your first property listing</p>
        </div>
      )}
      {!loading && !error && properties.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((p) => (
            <PropertyCard
              key={p._id}
              property={p}
              onEdit={(id) => navigate(`/listings/${id}/edit`)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
