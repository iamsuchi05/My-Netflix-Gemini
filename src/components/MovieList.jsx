import React from 'react'
import { useSelector } from 'react-redux'
import MovieCard from './MovieCard'

const MovieList = ({title,movies}) => {
    if (!movies) return null;
    console.log(movies[0].poster_path)
  return (
    <div className='movie-list-main-card-container'>
         <h2>{title}</h2>
        <div className='movie-list-card-container'> 
        
        <div className='movie-list-card'>
            {
                movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie}/>    
                ))
            }
             
        </div>
           
        </div>
    </div>
  )
}

export default MovieList