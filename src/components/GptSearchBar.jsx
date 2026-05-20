import React, { useRef } from 'react'
import lang from '../utils/languageConstants'
import { useDispatch, useSelector } from 'react-redux'
import store from '../utils/appStore'
import genAI from '../utils/openAi'
import { API_OPTIONS } from '../utils/constants'
import { addGptMovieResults } from '../utils/gptSlice'

const GptSearchBar = () => {

  const langKey = useSelector((store) => store.config.lang) 

  const searchText = useRef(null)

  const dispatch = useDispatch();

  const searchMovieTMDB = async (movie) => {
    const data = await fetch('https://api.themoviedb.org/3/search/movie?query='+movie+'&include_adult=false&language=en-US&page=1',
       API_OPTIONS)
      const json = await data.json();
       return json.results;
  }

 async function handleGptSearchClick() {

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const gptQuery =
    "Act as a Movie Recommendation system and suggest some movies for the query: " +
    searchText.current.value +
    ". Only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";

  const result = await model.generateContent(gptQuery);
  
  //console.log(result);

  const movies = result.response.text().split(",");

  console.log(movies);



  const promiseArray = movies.map((movie) => searchMovieTMDB(movie));
  
  const tmdbResults = await Promise.all(promiseArray);

  console.log(tmdbResults)

  dispatch(addGptMovieResults({movieNames:movies, movieResults:tmdbResults,}))
  
}



  return (
    <div className='gpt-search-bar-container'>
        <form onSubmit={(e) => e.preventDefault()}>
            <input ref={searchText} type='text' placeholder={lang[langKey].gptSearchPlaceholder}/>
            <button className='gpt-search-button' type='button' onClick={handleGptSearchClick}>{lang[langKey].search}</button>
        </form>
    </div>
  )
}

export default GptSearchBar