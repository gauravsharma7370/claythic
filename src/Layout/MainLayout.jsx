import Navbar from "../Components/Navbar";
import Footer from  "../Components/Footer";
import { Outlet } from "react-router-dom";
import "../assets/style/mainlayout.css";

function MainLayout()
{
    return(
<>

<Navbar/>
<Outlet/>
<Footer/>

</>
    )
}

export default MainLayout