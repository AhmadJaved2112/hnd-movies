// components/MovieDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaCalendar, FaHeart, FaPlay, FaArrowLeft, FaImdb } from 'react-icons/fa';
import { useMovieContext } from '../context/MovieContext';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { nowPlayingMovies, upcommingMovies, trendingMovies, topRatedMovies, popularMovies } = useMovieContext();
  
  const [movie, setMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      
      // Pehle context mein dhoondo
      const allMovies = [
        ...(nowPlayingMovies || []),
        ...(upcommingMovies || []),
        ...(trendingMovies || []),
        ...(topRatedMovies || []),
        ...(popularMovies || [])
      ];

      const contextMovie = allMovies.find(m => m.id === parseInt(id));
      
      if (contextMovie) {
        setMovie(contextMovie);
      }

      // API se additional details fetch karo
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`
        );
        const data = await response.json();
        setMovieDetails(data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovieDetails();
    }
  }, [id, nowPlayingMovies, upcommingMovies, trendingMovies, topRatedMovies, popularMovies, API_KEY]);

  // Display movie using either context data or API data
  const displayMovie = movieDetails || movie;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-white text-xl">Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (!displayMovie) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-3xl mb-4">Movie not found!</h2>
          <p className="text-gray-400 mb-6">The movie you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Get trailer if available
  const trailer = movieDetails?.videos?.results?.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <div className="min-h-screen bg-gray-900 relative">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-30 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
      >
        <FaArrowLeft />
      </button>

      {/* Hero Section with Backdrop */}
      <div className="relative h-[70vh] w-full">
        <img
          src={displayMovie.backdrop_path 
            ? `https://image.tmdb.org/t/p/original${displayMovie.backdrop_path}`
            : `https://image.tmdb.org/t/p/original${displayMovie.poster_path}`
          }
          alt={displayMovie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent" />
      </div>

      {/* Movie Details */}
      <div className="container mx-auto px-4 -mt-48 relative z-20 pb-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="md:w-1/3 lg:w-1/4">
            <img
              src={displayMovie.poster_path 
                ? `https://image.tmdb.org/t/p/w500${displayMovie.poster_path}`
                : 'https://via.placeholder.com/500x750?text=No+Poster'
              }
              alt={displayMovie.title}
              className="w-full rounded-lg shadow-2xl border border-gray-700"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x750?text=No+Poster';
              }}
            />
          </div>

          {/* Info */}
          <div className="md:w-2/3 lg:w-3/4 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{displayMovie.title}</h1>
            
            {/* Tagline if available */}
            {displayMovie.tagline && (
              <p className="text-xl text-gray-400 mb-4 italic">"{displayMovie.tagline}"</p>
            )}
            
            {/* Rating, Year, Runtime */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="flex items-center bg-yellow-600/20 px-4 py-2 rounded-full">
                <FaStar className="text-yellow-400 mr-2" />
                <span className="font-semibold">{displayMovie.vote_average?.toFixed(1)}</span>
                <span className="text-gray-400 text-sm ml-2">({displayMovie.vote_count} votes)</span>
              </div>
              
              <div className="flex items-center bg-blue-600/20 px-4 py-2 rounded-full">
                <FaCalendar className="text-blue-400 mr-2" />
                <span>{displayMovie.release_date?.split('-')[0] || 'N/A'}</span>
              </div>
              
              {displayMovie.runtime > 0 && (
                <div className="flex items-center bg-green-600/20 px-4 py-2 rounded-full">
                  <span className="text-green-400 mr-2">⏱️</span>
                  <span>{displayMovie.runtime} min</span>
                </div>
              )}
              
              {displayMovie.adult && (
                <div className="bg-red-600/20 px-4 py-2 rounded-full">
                  <span className="text-red-400 font-semibold">18+</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {displayMovie.genres && displayMovie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {displayMovie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-gray-800 px-4 py-2 rounded-full text-sm border border-gray-700"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {displayMovie.overview || 'No overview available.'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              {trailer ? (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition"
                >
                  <FaPlay /> Watch Trailer
                </a>
              ) : (
                <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition">
                  <FaPlay /> Watch Now
                </button>
              )}
              
              <button className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition">
                <FaHeart /> Add to Favorites
              </button>
            </div>

            {/* Cast Section (if available) */}
            {movieDetails?.credits?.cast?.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-semibold mb-4">Top Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {movieDetails.credits.cast.slice(0, 4).map((actor) => (
                    <div key={actor.id} className="text-center">
                      <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-gray-700 mb-2">
                        {actor.profile_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl text-gray-400">
                            🎭
                          </div>
                        )}
                      </div>
                      <p className="font-medium text-sm">{actor.name}</p>
                      <p className="text-xs text-gray-400">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;