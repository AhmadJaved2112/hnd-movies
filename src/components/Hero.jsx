import { useState, useEffect } from 'react'
import { useMovieContext } from '../context/MovieContext'

const Hero = () => {
  const [overview, setOverview] = useState('')
  const { popularMovies, loading } = useMovieContext();


  useEffect(() => {
    if (popularMovies && popularMovies.length > 0) {
      const displayBanner = popularMovies[0];
      setOverview(displayBanner.overview);
    }
  }, [popularMovies]);


  if (loading) {
    return <div className="h-full flex items-center">Loading...</div>;
  }


  if (!popularMovies || popularMovies.length === 0) {
    return <div className="h-full flex items-center">No movies found</div>;
  }

  const heroMovie = popularMovies[19];

  return (
    <div className='h-full md:h-120 lg:h-150 flex items-center relative'>


      <div className='w-full md:w-1/2 relative z-10 text-white'>
        <h1 className="text-5xl lg:text-7xl font-bold mb-4">{heroMovie.title}</h1>
        <p className="lg:text-lg text-gray-200 mb-4 leading-relaxed">
          {overview || heroMovie.overview}
        </p>
        <p className="text-lg mb-4">
          ⭐ {heroMovie.vote_average?.toFixed(1)} / 10
        </p>
        

        <div className="mt-6 flex gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg">
            Watch Now
          </button>
          <button className="bg-[#1C1C1E] hover:bg-[#2C2C2E] text-white px-6 py-2 rounded-lg">
            More Info
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero