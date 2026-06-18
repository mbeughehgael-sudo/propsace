import { useState, useEffect, useCallback } from 'react';
import api from '../api/axiosInstance';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';

const EMPTY_FILTERS = { city: '', minPrice: '', maxPrice: '' };

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      const { data } = await api.get('/properties', { params });
      setProperties(data);
    } catch {
      setError('Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(fetchProperties, 400);
    return () => clearTimeout(timeout);
  }, [fetchProperties]);

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Find Your Next Property</h1>
      <div className="flex gap-6 items-start">
        <div className="w-64 shrink-0">
          <FilterSidebar filters={filters} onChange={handleFilterChange} onReset={() => setFilters(EMPTY_FILTERS)} />
        </div>
        <div className="flex-1">
          {loading && (
            <div className="flex justify-center items-center h-48 text-gray-400">Loading...</div>
          )}
          {!loading && error && (
            <div className="bg-red-50 text-red-600 rounded-lg p-4">{error}</div>
          )}
          {!loading && !error && properties.length === 0 && (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <p className="text-lg">No properties found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
          {!loading && !error && properties.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
