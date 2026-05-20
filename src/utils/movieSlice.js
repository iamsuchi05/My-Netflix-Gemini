import { createSlice } from "@reduxjs/toolkit";
import reducer from "./userSlice"

const movieSlice = createSlice(
     {
        name:'movies',
        initialState: {
            nowPlayingMovies:null,
            trailerVideo:null,
            popularMovies:null,
            topRatedMovies:null,
            upComingMovies:null,
            activeMovie:null,
        },
        reducers: {
            addNowPlayingMovies: (state,action) => {
                state.nowPlayingMovies = action.payload;
            },
             addPopluarMovies: (state,action) => {
                state.popularMovies = action.payload;
            },
            addTopRatedMovies: (state,action) => {
                state.topRatedMovies = action.payload;
            },
             addUpcomingMovies: (state,action) => {
                state.upComingMovies = action.payload;
            },
            addTrailerVideo: (state,action) => {
                state.trailerVideo = action.payload;
            },
            setActiveMovie: (state,action) => {
                state.activeMovie = action.payload;
            },
        }
     }
)


export const {addNowPlayingMovies,addTrailerVideo,addPopluarMovies,addTopRatedMovies,addUpcomingMovies,setActiveMovie} = movieSlice.actions;

export default movieSlice.reducer;