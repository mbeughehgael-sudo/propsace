import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.get(`/properties/${id}`)
      .then(({ data }) => { if (active) setProperty(data); })
      .catch(() => { if (active) setError('Property not found.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function handleDelete() {
    if (!confirm('Delete this property?')) return;
    await api.delete(`/properties/${id}`);
    navigate('/my-listings');
  }

  if (loading) return <div className="flex justify-center items-center h-64 text-gray-400">Loading...</div>;
  if (error) return <div className="max-w-3xl mx-auto px-4 py-12 text-red-500">{error}</div>;

  const isAuthor = user && property.author._id === user.id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {property.images?.[0] && (
          <img src={property.images[0]} alt={property.title} className="w-full h-72 object-cover" />
        )}
        <div className="p-6">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <span className="text-xs font-semibold uppercase text-primary bg-blue-50 px-2 py-0.5 rounded">
                {property.type}
              </span>
              <h1 className="text-3xl font-bold mt-2">{property.title}</h1>
              <p className="text-gray-500 mt-1">{property.city}, {property.country}</p>
            </div>
            <p className="text-3xl font-bold text-primary">CFA {property.price.toLocaleString()}</p>
          </div>
          <p className="mt-4 text-gray-700 leading-relaxed">{property.description}</p>
          <p className="mt-4 text-sm text-gray-400">
            Listed by <span className="font-medium text-gray-600">{property.author.username}</span>
          </p>
          {isAuthor && (
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => navigate(`/listings/${id}/edit`)}
                className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-blue-50"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 border border-red-400 text-red-500 rounded-lg hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
