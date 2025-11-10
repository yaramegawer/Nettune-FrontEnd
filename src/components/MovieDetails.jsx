import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, token } = useAuth();
  const [movieData, setMovieData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Using /api prefix which will be proxied in development
        const response = await fetch(`/api/movies/${id}`, {
          headers: {
            accept: "application/json",
            token: `net ${token}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to fetch movie");
        setMovieData(data);
      } catch (error) {
        setErrorMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id, isAuthenticated, token, navigate]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      // Using /api prefix which will be proxied in development
      const response = await fetch(`/api/comments/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: newComment }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to add comment");

      setMovieData(prev => ({
        ...prev,
        comments: [...(prev.comments || []), data.comment],
        totalComments: (prev.totalComments || 0) + 1,
      }));
      setNewComment("");
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p className="text-white text-center mt-6">Loading...</p>;
  if (errorMsg) return <p className="text-red-500 text-center mt-6">{errorMsg}</p>;

  const { movie, comments = [], totalComments = 0, embedUrl } = movieData;
  console.log('Movie data:', movie);
  console.log('Video URL:', movie?.videoUrl);
  console.log('Embed URL:', embedUrl);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #0f0000 0%, #0a2628 50%, #0f0000 100%)' }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-8 py-8">
        <h1 className="text-5xl font-bold text-white mb-4">{movie.title}</h1>
        <div className="flex items-center gap-2 text-white mb-8">
          <span className="text-yellow-400">⭐</span>
          <span className="text-xl font-medium">{movie.rating?.toFixed(1) || "N/A"}</span>
        </div>

        {/* Main Content - Side by Side Layout */}
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* Left Side - Movie Photo */}
          <div className="lg:w-1/3">
            <img
              src={movie.image?.url || "/no-movie.png"}
              alt={movie.title}
              className="w-full h-auto rounded-xl shadow-2xl border border-gray-700"
            />
          </div>

          {/* Right Side - Description and Button */}
          <div className="lg:w-2/3 space-y-8">
            {/* Description */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <h2 className="text-2xl text-white mb-4">Description</h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                {movie.description || "No description available."}
              </p>
              
              {/* Movie Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Genre</span>
                  <span className="text-white text-lg">
                    {movie.genre || movie.genres?.join(', ') || "Not specified"}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Release Year</span>
                  <span className="text-white text-lg">
                    {movie.releaseYear || movie.year || "Not specified"}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Director</span>
                  <span className="text-white text-lg">
                    {movie.director || "Not specified"}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Duration</span>
                  <span className="text-white text-lg">
                    {movie.duration || movie.runtime ? `${movie.duration || movie.runtime} min` : "Not specified"}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Language</span>
                  <span className="text-white text-lg">
                    {movie.language || "Not specified"}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm font-medium">Country</span>
                  <span className="text-white text-lg">
                    {movie.country || "Not specified"}
                  </span>
                </div>
              </div>
            </div>

            {/* Watch Now Button */}
            {movie.videoUrl && (movie.videoUrl.includes('embed') || movie.videoUrl.includes('nextgencloudtools')) ? (
              <div>
                <button 
                  onClick={() => window.open(movie.videoUrl, '_blank')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 flex items-center justify-center gap-3 text-xl"
                >
                  <span className="text-2xl">▶️</span>
                  Watch Now
                </button>
              </div>
            ) : embedUrl ? (
              <div>
                <div className="relative w-full h-96 rounded-xl overflow-hidden">
                  <iframe
                    src={embedUrl}
                    title={movie.title}
                    frameBorder="0"
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                  ></iframe>
                </div>
              </div>
            ) : movie.videoUrl ? (
              <div>
                <video
                  controls
                  className="w-full rounded-xl"
                  preload="metadata"
                >
                  <source src={movie.videoUrl} type="video/mp4" />
                  <source src={movie.videoUrl} type="video/webm" />
                  <source src={movie.videoUrl} type="video/ogg" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : null}
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-gray-900 rounded-xl p-8 border border-gray-700">
          <h2 className="text-2xl text-white mb-6">
            Comments ({totalComments})
          </h2>
          
          <div className="space-y-6 mb-8">
            {comments.length > 0 ? (
              comments.map((c, index) => (
                <div
                  key={c._id}
                  className="bg-gray-800/50 rounded-xl p-6 border border-gray-700"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">
                        {(c.userId?.username || "A")[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        {c.userId?.username || "Anonymous"}
                      </p>
                      <p className="text-gray-400 text-xs">
                        Comment #{index + 1}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed pl-11">{c.text}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-400">
                <p className="text-lg">No comments yet</p>
                <p className="text-sm">Be the first to share your thoughts!</p>
              </div>
            )}
          </div>
          
          <div className="border-t border-gray-700 pt-6">
            <h3 className="text-xl font-semibold mb-4 text-white">Add a Comment</h3>
            <div className="flex flex-col gap-4">
              <textarea
                placeholder="Share your thoughts about this movie..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-900/80 text-white border border-gray-600 focus:outline-none focus:border-purple-500 resize-none"
                rows="3"
              />
              <button
                onClick={handleAddComment}
                disabled={isSubmitting || !newComment.trim()}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 self-start"
              >
                {isSubmitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;