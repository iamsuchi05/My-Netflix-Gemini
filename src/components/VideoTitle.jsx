import React from 'react'

const VideoTitle = ({title,overview}) => {
  return (
    <div className='title-overview-container'>
        <h1>{title}</h1>
        <p>{overview}</p>
        <div className='play-info-button-container'>
            
            <button> <span className='play-button'> ▶︎</span>  Play</button>
            <button> ⓘ More Info</button>
        </div>
    </div>
  )
}

export default VideoTitle