import './header.css';
import{ Link, Outlet } from "react-router-dom";
import Login from './login';
import { useNavigate } from 'react-router-dom';


const Header = () => {
    const navigate = useNavigate();

    
    return (
       <>
        <div className="header">
        <div  id='logo-bdr'> <img src="sportslogo.png" alt="logo"  id='logo'/></div>
        <div id='logo-bdr1'><img src="emblem.png" alt="" id='emblem'/></div>
        <h1 id='kh'>Khelo </h1><h1 id='in'>India</h1>
        <h2 id='yg'>Youth Games</h2>
        {/* <i class="fa-solid fa-user"></i> */}
{/*        
        <button class="btn" onClick={() => navigate('/Login')}>Login</button> */}
        <button class="animated-button" onClick={() => navigate('/Login')}>
  <svg xmlns="http://www.w3.org/2000/svg" class="arr-2" viewBox="0 0 24 24">
    <path
      d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
    ></path>
  </svg>
  <span class="text">L O G I N</span>
  <span class="circle"></span>
  <svg xmlns="http://www.w3.org/2000/svg" class="arr-1" viewBox="0 0 24 24">
    <path
      d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
    ></path>
  </svg>
</button>

         
        
        </div>
        <div className='nav'>
            
            <ul className="navbar__list">
                <li className="navbar__item"><Link to="/" id="link">Home</Link></li>
                <li className="navbar__item"><Link to="/About" id="link">About</Link></li>
                <li className="navbar__item"><Link to="/Contact" id="link">Contact</Link></li>
                <li className="navbar__item"><Link to="/News" id="link">News</Link></li>
            </ul>
        </div>
       </>
        
    );
}
export default Header;