import {BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import About from "../Pages/About";


function AppRoutes()
{
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<MainLayout/>}>
            <Route index element={<Home/>} />
            <Route path="about" element={<About/>}/>
            </Route>
        </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes