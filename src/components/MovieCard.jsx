import React, { useState, useEffect } from 'react';
import startImg from '../assets/star.png';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Movies = ({ movie: { _id, title, rating, image } }) => {
  const navigate = useNavigate();
  const handleClick = () => navigate(`/movies/${_id}`);
  return (
    <div
      className="movie-card cursor-pointer hover:scale-105 transition-transform"
      onClick={handleClick}
    >
      <img src={image?.url?.trim() || '/no-movie.png'} alt={title} />
      <div className="mt-4">
        <h3>{title}</h3>
        <div className="content">
          <div className="rating">
            <img src={startImg} alt="Star Icon" />
            <p>{typeof rating === 'number' ? rating.toFixed(1) : 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const genres = [
  'Action', 'Action & Adventure', 'Animation', 'Biography', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Kids', 'Music', 'Musical', 'Mystery', 'News', 'Sci-Fi', 'Science Fiction', 'Sport', 'Talk-Show', 'Thriller', 'Romance'
];

const MovieCard = () => {
  const { token } = useAuth();
  const location = useLocation();

  const [movieList, setMovieList] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filters
  const [selectedRating, setSelectedRating] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState(null);

  const [showGenres, setShowGenres] = useState(false);
  const [showRatings, setShowRatings] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const resetFilters = () => {
    setSelectedGenre(null);
    setSelectedRating(null);
    setSortOrder(null);
    setPage(1);
  };

  // Get search term from query string
  const params = new URLSearchParams(location.search);
  const searchTerm = params.get('search');

  useEffect(() => {
    const fetchMovies = async () => {
      setErrorMsg('');
      setLoading(true);
      try {
        let url;
        if (searchTerm) {
          // Using /api prefix which will be proxied in development
          url = `/api/movies/search/${encodeURIComponent(searchTerm)}`;
        } else {
          // Add filters and pagination only for the main movies endpoint
          const query = new URLSearchParams();
          query.set('page', String(page));
          if (selectedRating !== null) query.set('rating', String(selectedRating));
          if (sortOrder !== null) query.set('sort', String(sortOrder));
          if (selectedGenre !== null) query.set('genre', String(selectedGenre));
          url = `/api/movies?${query.toString()}`;
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: {
            accept: 'application/json',
            ...(token ? { token: token.startsWith('net ') ? token : `net ${token}` } : {}),
          },
        });
        const data = await response.json();
        if (!response.ok || (!data.movies && !data.movie)) {
          setErrorMsg(data.Error || data.message || 'Failed to fetch movies');
          setMovieList([]);
          setTotalPages(1);
          setHasNext(false);
          setHasPrev(false);
          setLoading(false);
          return;
        }
        const moviesArr = data.movies || data.movie || [];
        setMovieList(moviesArr);
        setTotalPages(data.totalPages || 1);
        setHasNext(Boolean(data.hasNext));
        setHasPrev(Boolean(data.hasPrev));
      } catch (error) {
        setErrorMsg('Error fetching movies. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [searchTerm, token, page, selectedRating, sortOrder, selectedGenre]);

  const handleSelectRating = (r) => {
    setSelectedRating(r);
    setPage(1);
  };

  const clearRating = () => {
    setSelectedRating(null);
    setPage(1);
  };

  const handleSort = (order) => {
    setSortOrder(order);
    setPage(1);
  };

  const handleSelectGenre = (genre) => {
    setSelectedGenre(genre);
    setPage(1);
  };

  const clearGenre = () => {
    setSelectedGenre(null);
    setPage(1);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}

      {/* Filtering Section */}
      <div className="flex justify-center gap-6 my-6 relative z-10">
        {/* Genres Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowGenres(!showGenres);
              setShowRatings(false);
              setShowSort(false);
            }}
            className="px-4 py-2 text-white border border-gray-500 rounded-lg bg-transparent hover:bg-gray-700 transition"
          >
            Genres {selectedGenre ? `: ${selectedGenre}` : ''}
          </button>
          {showGenres && (
            <div className="absolute mt-2 w-48 bg-gray-800 rounded-lg shadow-lg p-2 max-h-60 overflow-y-auto">
              <button
                onClick={() => {
                  clearGenre();
                  setShowGenres(false);
                }}
                className={`block w-full text-left px-3 py-1 rounded-lg ${
                  selectedGenre === null ? 'bg-green-600' : 'hover:bg-gray-700'
                } text-white`}
              >
                All Genres
              </button>
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    handleSelectGenre(g);
                    setShowGenres(false);
                  }}
                  className={`block w-full text-left px-3 py-1 rounded-lg ${
                    selectedGenre === g ? 'bg-green-600' : 'hover:bg-gray-700'
                  } text-white`}
                >
                  {g}
                </button>
                
              ))}
              
            </div>
          )}
        </div>

        {/* Ratings Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRatings(!showRatings);
              setShowGenres(false);
              setShowSort(false);
            }}
            className="px-4 py-2 text-white border border-gray-500 rounded-lg bg-transparent hover:bg-gray-700 transition"
          >
            Ratings {selectedRating ? `: ${selectedRating}` : ''}
          </button>
          {showRatings && (
            <div className="absolute mt-2 w-40 bg-gray-800 rounded-lg shadow-lg p-2">
              <button
                onClick={() => {
                  clearRating();
                  setShowRatings(false);
                }}
                className={`block w-full text-left px-3 py-1 rounded-lg ${
                  selectedRating === null ? 'bg-red-600' : 'hover:bg-gray-700'
                } text-white`}
              >
                All Ratings
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    handleSelectRating(r);
                    setShowRatings(false);
                  }}
                  className={`block w-full text-left px-3 py-1 rounded-lg ${
                    selectedRating === r ? 'bg-red-600' : 'hover:bg-gray-700'
                  } text-white`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowSort(!showSort);
              setShowGenres(false);
              setShowRatings(false);
            }}
            className="px-4 py-2 text-white border border-gray-500 rounded-lg bg-transparent hover:bg-gray-700 transition"
          >
            Sort {sortOrder === 1 ? '↓' : sortOrder === -1 ? '↑' : ''}
          </button>
          {showSort && (
            <div className="absolute mt-2 w-36 bg-gray-800 rounded-lg shadow-lg p-2">
              <button
                onClick={() => {
                  handleSort(null);
                  setShowSort(false);
                }}
                className={`block w-full text-left px-3 py-1 rounded-lg ${
                  sortOrder === null ? 'bg-blue-600' : 'hover:bg-gray-700'
                } text-white`}
              >
                All Movies
              </button>
              <button
                onClick={() => {
                  handleSort(-1);
                  setShowSort(false);
                }}
                className={`block w-full text-left px-3 py-1 rounded-lg ${
                  sortOrder === -1 ? 'bg-blue-600' : 'hover:bg-gray-700'
                } text-white`}
              >
                Rating ↑
              </button>
              <button
                onClick={() => {
                  handleSort(1);
                  setShowSort(false);
                }}
                className={`block w-full text-left px-3 py-1 rounded-lg ${
                  sortOrder === 1 ? 'bg-blue-600' : 'hover:bg-gray-700'
                } text-white`}
              >
                Rating ↓
              </button>
            </div>
          )}

          <button
          onClick={resetFilters}
           className="px-4 py-2 mx-4 text-white border border-gray-500 rounded-lg bg-transparent hover:bg-gray-700 transition"
  >
          Reset Filters
        </button>
        </div>
      </div>

      {/* Movie List */}
      <div className="movie-list">
        {movieList.map((movie) => (
          <Movies key={movie._id} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination flex items-center justify-center gap-4 mt-6 mb-6">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={!hasPrev}
          className="px-2 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-white">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!hasNext}
          className="px-2 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
