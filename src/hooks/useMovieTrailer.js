import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { useEffect } from "react";
import { addTrailerVideo } from "../utils/movieSlice";

const useMovieTrailer = ({movieId}) => {
     const dispatch = useDispatch();

    const getMovieVideos =  async () => {
        if (!movieId) return;
        try {
            const data = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos`, API_OPTIONS);
            const json = await data.json();
            
            if (json.results) {
                const filterData = json.results.filter((video) => video.type === "Trailer");   
                const trailer = filterData.length ? filterData[0] : json.results[0];
                dispatch(addTrailerVideo(trailer));
            }
        } catch (error) {
            console.error("Error fetching movie trailer:", error);
        }
    }


    useEffect(() => {
        getMovieVideos();
    },[movieId])

}

export default useMovieTrailer;