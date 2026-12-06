import LatestMovies from "../components/LatestMovies/LatestMovies";
import LatestPageBanner from "../components/LatestPageBanner/LatestPageBanner";
import LatestSeries from "../components/LatestSeries/LatestSeries";

const Latest = () => {
    return ( 
    <>
        <LatestPageBanner/>
        <LatestSeries/>
        <LatestMovies/>
    </> );
}
 
export default Latest;