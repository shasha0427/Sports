import Header from "./header";
import Footer from "./footer";
import './home.css';
import{ Link, Outlet } from "react-router-dom";
import Slider from "react-slick";
import Slide from "../project/slider";
import Map from "./map";



const Home = () => {
    return (
      <>
        <Header/>
        {/* <div className='nav'>
            
            <ul className="navbar__list">
                <li className="navbar__item"><Link to="/Home" id="link">Home</Link></li>
                <li className="navbar__item"><Link to="/About" id="link">About</Link></li>
                <li className="navbar__item"><Link to="/Contact" id="link">Contact</Link></li>
                <li className="navbar__item"><Link to="/News" id="link">News</Link></li>
            </ul>
        </div> */}
        <Outlet/>
      
            {/* <Slide/> */}
            {/* <div className="home"> 
                <h1 className="home__title">Welcome to Khelo India Youth Games</h1>
            </div> */}
            {/* <h1 id="cric">Cricket</h1> */}
            {/* <div id="home-main">
                <div id="home-main1"></div>
                    <div id="home-main2"></div>
                    <div id="home-main3"></div>
                
            </div>  */}
        {/* <Map/> */}
        <Footer/> 
        </> 
    );
}
export default Home;