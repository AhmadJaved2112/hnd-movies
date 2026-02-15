import React, { createContext, useState, useEffect, useContext } from 'react';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {

    // API Key from .ENV File
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY

    const [nowPlayingMovies, setNowPlayingMovies] = useState([])
    const [upcommingMovies, setUpcommingMovies] = useState([])
    const [trendingMovies, setTrendingMovies] = useState([])
    const [topRatedMovies, setTopRatedMovies] = useState([])
    const [popularMovies, setPopularMovies] = useState([])
    const [loading, setLoading] = useState(true)


    useEffect(() => {

        const allMovies = []

        // 🎬 Fetch Upcomming Movies Data
        const fetchUpcommingMovie = () => {
            fetch(`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`)
                .then(res => res.json())
                .then(data => {
                    setUpcommingMovies(data.results);
                    setLoading(false);
                })
                .catch(err => console.log(err));
        }


        // 🎬 Fetch Trending Movies Data
        const fetchTrendingMovies = () => {
            fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`)
                .then(res => res.json())
                .then(data => {
                    setTrendingMovies(data.results);
                    setLoading(false);
                })
                .catch(err => console.log(err));
        }


        // 🎬 Fetch Top Rated Movies Data
        const fetchTopRatedMovies = () => {

            fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`)
                .then(res => res.json())
                .then(data => {
                    setTopRatedMovies(data.results);
                    setLoading(false);
                })
                .catch(err => console.log(err));
        }


        // 🎬 Fetch Popular Movies Data
        const fetchpopularMovies = () => {
            fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
                .then(res => res.json())
                .then(data => {
                    setPopularMovies(data.results);
                    setLoading(false);
                })
                .catch(err => console.log(err));
        }


        // 🎬 Fetch Now Playing Movies Data
        const fetchNowPlayingMovies = () => {
            fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`)
                .then(res => res.json())
                .then(data => {
                    setNowPlayingMovies(data.results);
                    setLoading(false);
                })
                .catch(err => console.log(err));
        }


        fetchNowPlayingMovies();
        fetchUpcommingMovie();
        fetchTrendingMovies();
        fetchTopRatedMovies();
        fetchpopularMovies();
    }, [API_KEY])

    const values = {
        nowPlayingMovies, upcommingMovies, trendingMovies, topRatedMovies, popularMovies, loading
    }

    return (
        <MovieContext.Provider value={values}>
            {children}
        </MovieContext.Provider>
    );
};

export const useMovieContext = () => {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error('useMovieContext must be used within MovieProvider');
    }
    return context;
};