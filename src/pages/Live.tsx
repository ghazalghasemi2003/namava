import ChampionsLeague from "../components/ChampionsLeague/ChampionsLeague";
import LivePageBanner from "../components/LivePageBanner/LivePageBanner";
import LiveStreaming from "../components/LiveStreaming/LiveStreaming";

const Live = () => {
    return ( 
    <>
        <LivePageBanner/>
        <LiveStreaming/>
        <ChampionsLeague/>
    </> );
}
 
export default Live;