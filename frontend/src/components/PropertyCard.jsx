import { Link } from 'react-router-dom';

export default function PropertyCard({ property, onDelete, onEdit }) {
  const img = property.images?.[0] || 'https://placehold.co/400x220?text=No+Image';

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden flex flex-col">
      <img src={img} alt={property.title} className="h-48 w-full object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase text-primary bg-blue-50 px-2 py-0.5 rounded w-fit mb-2">
          {property.type}
        </span>
        <h3 className="font-bold text-lg leading-tight mb-1">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-2">{property.city}, {property.country}</p>
        <p className="text-primary font-bold text-xl mt-auto">CFA {property.price.toLocaleString()}</p>
        <div className="flex gap-2 mt-3">
          <Link
            to={`/properties/${property._id}`}
            className="flex-1 text-center text-sm border border-primary text-primary rounded py-1 hover:bg-blue-50"
          >
            View
          </Link>
          {onEdit && (
            <button
              onClick={() => onEdit(property._id)}
              className="flex-1 text-sm border border-gray-300 rounded py-1 hover:bg-gray-50"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(property._id)}
              className="flex-1 text-sm border border-red-300 text-red-500 rounded py-1 hover:bg-red-50"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
