import { Outlet } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import FloatingSwiper from "../components/FloatingSwiper/FloatingSwiper";

const MainLayout = () => {
    return ( 
        <>
        <Header/>
        <FloatingSwiper/>
        <main>
            <Outlet/>
        </main>
        <Footer/>
        </>
     );
}
 
export default MainLayout;