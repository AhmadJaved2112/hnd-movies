import React from 'react'
import { FaCalendar, FaHeart, FaInfoCircle, FaPlay, FaStar } from 'react-icons/fa';

const MoviesGrid = ({ gridMoviesData, searchTerm }) => {
  return (
    <div>
        {/* Movies Grid - All movies shown without pagination */}
        {gridMoviesData.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {gridMoviesData.map((movie) => (
              <div
                key={movie.id}
                className="bg-[#1C1C1E] rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group cursor-pointer"
              >
                {/* Poster */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={movie.poster_path 
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : 'https://via.placeholder.com/500x750?text=No+Poster'
                    }
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                    }}
                  />
                  
                  {/* Overlay with actions */}
                  <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                    <div className="flex gap-2 w-full">
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1 transition">
                        <FaPlay size={12} /> Watch
                      </button>
                      <button className="w-10 h-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg flex items-center justify-center transition">
                        <FaHeart className="text-white" />
                      </button>
                      <button className="w-10 h-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg flex items-center justify-center transition">
                        <FaInfoCircle className="text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span className="text-white font-semibold text-sm">
                      {movie.vote_average?.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Movie Info */}
                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-1">
                    {movie.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400 gap-1">
                      <FaCalendar className="text-blue-500" />
                      <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
                    </div>
                    <span className="text-gray-400">
                      🎬 {movie.vote_count?.toLocaleString()} votes
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // No results
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl mb-4">
              {searchTerm 
                ? `No movies found matching "${searchTerm}"` 
                : 'No movies available'}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
    </div>
  )
}

export default MoviesGrid