import React from 'react'
import VideoBackground from './VideoBackground'
import VideoTitle from './VideoTitle'
import { useSelector } from 'react-redux'

const MainContainer = () => {

    const movies = useSelector((store) => store.movies?.nowPlayingMovies)
    const activeMovie = useSelector((store) => store.movies?.activeMovie)

    if(!movies) return;

    const mainMovie = activeMovie || movies[0];
   

    const {original_title,overview,id} = mainMovie;

  return (
    <div className='netflix-videobackground-title-container'>
         <VideoTitle title={original_title} overview={overview}/>
        <VideoBackground movieId={id}/>
       
    </div>
  )
}

export default MainContainer