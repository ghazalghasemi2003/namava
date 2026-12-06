import HomePageBanner from "../components/HomePageBanner/HomePageBanner";
import LiveStreaming from "../components/LiveStreaming/LiveStreaming";
import NamavaOnly from "../components/NamavaOnly/NamavaOnly";
import SeriesPosters from "../components/SeriesPosters/SeriesPosters";
import Special from "../components/Special/Special";
import Stars from "../components/Stars/Stars";
import UpdatedSeries from "../components/UpdatedSeries/UpdatedSeries";

const Home = () => {
    return ( 
        <>
            <HomePageBanner/>
            <Special/>
            <LiveStreaming/>
            <NamavaOnly/>
            <UpdatedSeries/>
            <Stars/>
            <SeriesPosters/>
        </>
     );
}
 
export default Home;