import {Link} from "react-router-dom";
import logo from "../assets/logo-claythic.jpeg";
import "../assets/style/navbar.css";

function Navbar()
{
    let logoHeight=50;
    return(       
    <nav>
            <img src={logo} alt="logo" className="logo"/>
        <div>
            <ul className="nav-menu">
                <li>
                    <Link to="/" className="menu-link">Home</Link>
                </li>
                <li>
                    <Link to="/about" className="menu-link">About</Link>
                </li>
            </ul>
        </div>
        <div className="search-button">
            <form className="nav-search">
                <input placeholder="Search" className="search "/>
                <button>Search</button>
            </form>

        </div>
    </nav>    
    )
}

export default Navbar;