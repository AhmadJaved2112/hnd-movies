import React, { useState, useEffect } from 'react';
import { useMovieContext } from '../context/MovieContext';
import MoviesGrid from '../components/MoviesGrid';

const Popular = () => {
  const { popularMovies, loading } = useMovieContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMovies, setFilteredMovies] = useState([]);


  useEffect(() => {
    if (!popularMovies) return;

    let movies = [...popularMovies];


    if (searchTerm) {
      movies = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMovies(movies);
  }, [popularMovies, searchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading Popular Movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="container mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Popular <span className="text-blue-500">Movies</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Dive into the world of cinema with the most popular movies of the moment. These are the films capturing hearts worldwide, from blockbuster hits to crowd-pleasing favorites. Updated daily based on viewer engagement and buzz, this collection represents what the world is watching right now.
          </p>
        </div>

        {/* Search Bar - Only Filter */}
        <div className="bg-[#1C1C1E] rounded-lg p-6 mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search movies by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-[#2C2C2E] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              width="20" 
              height="20" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            
            {/* Clear Search Button */}
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <MoviesGrid gridMoviesData={filteredMovies} searchTerm={searchTerm} />
      </div>
    </div>
  );
};

export default Popular;