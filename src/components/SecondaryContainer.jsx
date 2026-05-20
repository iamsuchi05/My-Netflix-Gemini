import React from 'react'
import MovieList from './MovieList'
import { useSelector } from 'react-redux';

const SecondaryContainer = () => {
      const movies = useSelector((store) => store.movies);

  return (
    <div className='movie-list-main-container'>
      <div className='movie-list-main-child-container'>
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Top Rated"} movies={movies.topRatedMovies} />
        <MovieList title={"Popular "} movies={movies.popularMovies} />
        <MovieList title={"Upcoming Movies"} movies={movies.upComingMovies} />
        <MovieList title={"Horror "} movies={movies.nowPlayingMovies} />
      </div>
    </div>
  )
}

export default SecondaryContainer