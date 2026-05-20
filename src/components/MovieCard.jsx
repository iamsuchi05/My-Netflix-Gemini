import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { setActiveMovie } from '../utils/movieSlice'

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  if (!movie || !movie.poster_path) return null;

  const handleClick = () => {
    dispatch(setActiveMovie(movie));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className='movie-card-image-container' onClick={handleClick}>
        <img className='cursor-pointer' src={IMG_CDN_URL + movie.poster_path} alt={movie.title || 'movie poster'} />
    </div>
  )
}

export default MovieCard