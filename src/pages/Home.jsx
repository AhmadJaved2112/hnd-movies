import { useState, useEffect } from 'react';
import Banner from '../assets/Banner.jpg'
import Hero from '../components/Hero'
import MoviesCarousel from '../components/MoviesCarousel'
import { useMovieContext } from '../context/MovieContext'
import Popular from './Popular';
import Toprated from './Toprated';
import Trending from './Trending';
import NowPlaying from './NowPlaying';

const Home = () => {
  const { popularMovies, nowPlayingMovies,trendingMovies, topRatedMovies, loading, error } = useMovieContext()
  const [backgroundImage, setBackgroundImage] = useState(null);

  useEffect(() => {

    const imagePath = popularMovies[5]?.backdrop_path || popularMovies[5]?.poster_path;

    if (imagePath) {
      setBackgroundImage(`https://image.tmdb.org/t/p/original${imagePath}`);
    } else {
      setBackgroundImage(null);
    }
  }, [popularMovies]);


  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }


  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-red-500 text-xl">Error: {error}</div>
      </div>
    );
  }

  return (
    <>

      <div
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : `url(${Banner})`,
        }}
      >
        <div className='absolute inset-0 bg-black/70' />
        <div className="relative z-10 container mx-auto px-3 lg:px-0 py-20">
          <Hero />
        </div>
      </div>

      

      <div className="container mx-auto px-3 lg:px-0">
        <div>
        <div className="mt-20">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Trending Movies
          </h1>
          <p className="text-gray-400 mt-2">
            "Stay in the loop with what everyone's talking about. From viral sensations to breakout hits, our Trending Movies collection brings you the titles that are taking the internet by storm. Don't miss out on the cinematic conversations of the moment!"
          </p>
        </div>
        <MoviesCarousel API_Data={trendingMovies} />
      </div >
        <div className='my-20'>
          <div className="mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Popular Movies
            </h1>
            <p className="text-gray-400 mt-2">
              "Stay in the loop with what everyone's talking about. From viral sensations to breakout hits, our Trending Movies collection brings you the titles that are taking the internet by storm. Don't miss out on the cinematic conversations of the moment!"
            </p>
          </div>

          <MoviesCarousel API_Data={popularMovies} />
        </div>
        <div>
          <div className="mt-20">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Now Playing Movies
            </h1>
            <p className="text-gray-400 mt-2">
              "Stay in the loop with what everyone's talking about. From viral sensations to breakout hits, our Trending Movies collection brings you the titles that are taking the internet by storm. Don't miss out on the cinematic conversations of the moment!"
            </p>
          </div>
          <MoviesCarousel API_Data={nowPlayingMovies} />
        </div>
        <div className='my-20'>
          <div className="mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Top Rated Movies
            </h1>
            <p className="text-gray-400 mt-2">
              "Stay in the loop with what everyone's talking about. From viral sensations to breakout hits, our Trending Movies collection brings you the titles that are taking the internet by storm. Don't miss out on the cinematic conversations of the moment!"
            </p>
          </div>
          <MoviesCarousel API_Data={topRatedMovies} />
        </div>
      </div>
    </>
  )
}

export default Home