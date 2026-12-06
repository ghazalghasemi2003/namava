import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Header from "../Header/Header";
// import Footer from "../Footer/Footer";
import Home from "../../pages/Home";
import MainLayout from "../../layouts/MainLayout";
import Movie from "../../pages/Movie";
import Series from "../../pages/Series";
import AuthLayout from "../../layouts/AuthLayout";
import LogIn from "../../pages/LogIn";
import Latest from "../../pages/Latest";
import Live from "../../pages/Live";
import Category from "../../pages/Category";
import Kids from "../../pages/Kids";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>}>
            <Route path="/" element={<Home/>}/>
            <Route path="/movie" element={<Movie/>}/>
            <Route path="/series" element={<Series/>}/>
            <Route path="/category" element={<Category/>}/>
            <Route path="/latest" element={<Latest/>}/>
            <Route path="/kids" element={<Kids/>}/>
            <Route path="/live" element={<Live/>}/>
          </Route>
          <Route element={<AuthLayout/>}>
            <Route path="/login" element={<LogIn/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
