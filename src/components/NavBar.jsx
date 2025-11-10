import React, { useState } from "react";
import logoImg from '../assets/Vector (2).png'
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const NavBar = () => {
  const { user, logout, isAuthenticated, token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    try {
      const response = await fetch(`http://localhost:3000/movies/search/${encodeURIComponent(searchTerm)}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'token': `net ${token}` } : {}),
        },
      });
      const data = await response.json();
      if (data.success) {
        // Navigate to /movies?search=term
        navigate(`/movies?search=${encodeURIComponent(searchTerm)}`);
      } else {
        alert(data.message || 'No movies found!');
      }
    } catch (err) {
      alert('Error searching for movies');
      console.error(err);
    }
  };

  return (
    <div className="NavBar">
      <div className="brand" aria-label="Brand logo area" >
        <img src={logoImg} alt="Logo Image" /> 
        <h2> Nettune </h2>
      </div>
      <div className="actions">
        <form className="search" role="search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search movies..."
            aria-label="Search movies"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </form>
        <nav className="links" aria-label="Primary">
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          {isAuthenticated ? (
            <>
              <span className="text-gray-300">Welcome, {user?.username}</span>
              <button 
                onClick={logout}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth">Sign In</Link>
          )}
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
