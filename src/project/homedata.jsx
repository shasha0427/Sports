import Slider from "react-slick";
import Slide from "../project/slider";
import Map from "./map";
import { useNavigate } from "react-router-dom";
import './home.css';




const HomeData = () => {
    const navigation = useNavigate();
    return (
        <>
         <Slide/>
     <div className="sha">       <div className="home"> 
        <h1 className="home__title"><h1>Welcome to Khelo India Youth Games</h1></h1>
    </div>
    
    <div id="home-main">
        <div id="home-main1" className="img-container" onClick={()=>navigation('/cricket')}><img id="img-cri" src="cric.jpg" alt="cricket"></img> <div className="overlay-text">Cricket</div>
        <button className="card-button">More Info</button></div>
            <div id="home-main2"  className="img-container" onClick={()=>navigation('/football')}><img id="img-foot" src="foot.png" alt="Football"></img> <div className="overlay-text">Football</div>
            <button className="card-button">More Info</button></div>
            <div id="home-main3"  className="img-container" onClick={()=>navigation('/shuttle')}><img id="img-bat" src="bat.png" alt="Batminton"></img><div className="overlay-text">Batminton</div>
            <button className="card-button">More Info</button></div>
        
    </div> </div>
    <Map/>
        </>
    );
}

export default HomeData;