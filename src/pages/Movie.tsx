import IraniMovies from "../components/IraniMovies/IraniMovies";
import KidsMovies from "../components/KidsMovies/KidsMovies";
import MoviePageBanner from "../components/MoviePageBanner/MoviePageBanner";

const Movie = () => {
    return ( 
    <>
        <MoviePageBanner/>
        <IraniMovies/>
        <KidsMovies/>
    </> );
}
 
export default Movie;