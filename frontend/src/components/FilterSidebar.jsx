import InputField from './InputField';

export default function FilterSidebar({ filters, onChange, onReset }) {
  return (
    <aside className="bg-white rounded-xl shadow p-5 space-y-4 h-fit">
      <h2 className="font-bold text-lg">Filters</h2>
      <InputField
        label="City"
        value={filters.city}
        onChange={(e) => onChange('city', e.target.value)}
        placeholder="e.g. Paris"
      />
      <InputField
        label="Min Price ($)"
        type="number"
        value={filters.minPrice}
        onChange={(e) => onChange('minPrice', e.target.value)}
        placeholder="0"
      />
      <InputField
        label="Max Price ($)"
        type="number"
        value={filters.maxPrice}
        onChange={(e) => onChange('maxPrice', e.target.value)}
        placeholder="1,000,000"
      />
      <button
        onClick={onReset}
        className="w-full text-sm text-gray-500 border rounded py-1.5 hover:bg-gray-50"
      >
        Reset Filters
      </button>
    </aside>
  );
}
