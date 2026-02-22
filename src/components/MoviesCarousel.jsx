// components/MoviesCarousel.jsx
import React, { useState, useEffect } from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';  // Link import kiya

const MoviesCarousel = ({ API_Data }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(5);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setCardsToShow(5);
            else if (window.innerWidth >= 768) setCardsToShow(3);
            else setCardsToShow(1);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        if (currentIndex < API_Data.length - cardsToShow) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    if (!API_Data || API_Data.length === 0) {
        return <div className="text-white text-center">Loading movies...</div>;
    }

    return (
        <div className="container mx-auto">
            {/* Navigation Buttons */}
            <div className="flex flex-wrap mb-8">
                <div className="w-full">
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:text-white hover:bg-blue-600 transition duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={currentIndex === 0}
                        >
                            <FaAngleLeft size={20} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:text-white hover:bg-blue-600 transition duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={currentIndex >= API_Data.length - cardsToShow}
                        >
                            <FaAngleRight size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Carousel */}
            <div className="relative overflow-hidden">
                <div 
                    className="flex transition-transform duration-500 ease-in-out -mx-2"
                    style={{
                        transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`
                    }}
                >
                    {API_Data.map((movie) => (
                        <div
                            key={movie.id}
                            className="shrink-0 w-full md:w-1/3 lg:w-1/5 px-2"
                        >
                            {/* YAHAN LINK ADD KIYA */}
                            <Link to={`/movie-details/${movie.id}`}>
                                <div className="bg-[#1C1C1E] rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full hover:scale-105 transform transition-all duration-300">
                                    <div className="h-64 overflow-hidden">
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                            alt={movie.title}
                                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                                            }}
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                                            {movie.title}
                                        </h3>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <span className="text-yellow-400 mr-1">★</span>
                                                <span className="text-white font-semibold">
                                                    {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                                                </span>
                                            </div>
                                            <span className="text-gray-400 text-sm">
                                                {movie.release_date || 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MoviesCarousel;