import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight">PropSpace</Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link to="/" className="hover:underline">Browse</Link>
          {user ? (
            <>
              <Link to="/listings/new" className="hover:underline">+ List Property</Link>
              <Link to="/my-listings" className="hover:underline">My Listings</Link>
              <Link to="/profile" className="hover:underline">Profile</Link>
              <button onClick={handleLogout} className="bg-white text-primary px-3 py-1 rounded hover:bg-gray-100">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="bg-white text-primary px-3 py-1 rounded hover:bg-gray-100">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
