import "../assets/style/footer.css";
import logo from "../assets/logo-claythic.jpeg";


function Footer()
{
    return(
        <>
       
       <div className="footer">
        <div className="footer-first-col">
            <img src={logo}/>
        </div>
        <div className="footer-second-col">
            <p>About Us</p>
        </div>
        <div className="footer-third-col">
            <p>Shop</p>
        </div>
        <div className="footer-four-col">
            <p>Follow us on Instagram </p>
        </div>
       </div>
        </>
    )

}

export default Footer