import { useNavigate } from "react-router-dom";
import './football.css';


const Football = () => {
    const football = useNavigate();
  return (
    <>
     <div className="footbg">
     <h1 className="football__title"><h1>Football</h1></h1>
        <div className="football">
            
            <div className="foot-crd1" onClick={()=>football('/fifa')}><img id="img-fifa" src="foot1.png" alt="fifa"></img> <div className="overlay-text">FIFA</div>
            <button className="card-button">More Info</button></div>
            <div className="foot-crd2" onClick={()=>football('/isl')}><img id="img-isl" src="foot2.png" alt="isl"></img> <div className="overlay-text">ISL</div>
            <button className="card-button">More Info</button></div>
            <div className="foot-crd3" onClick={()=>football('/pl')}><img id="img-pl" src="foot3.png" alt="pl"></img> <div className="overlay-text">PL</div>
            <button className="card-button">More Info</button></div>
            
        </div>
        <div class="football-info">
    <h2>About Football</h2>
    <p>Football, also known as soccer in some countries, is a team sport played between two teams of eleven players with a spherical ball. It is one of the most popular sports in the world.</p>
    <p>The objective of the game is to score more goals than the opposing team. A goal is scored when the ball completely crosses the goal line between the goalposts.</p>
    <h3>History of Football</h3>
    <p>The modern form of football originated in England in the late 19th century, although various forms of football have been played for centuries across different cultures.</p>
    <p>It became an international sport after the formation of the Fédération Internationale de Football Association (FIFA) in 1904. The first FIFA World Cup was held in 1930, which is now considered the most prestigious football tournament in the world.</p>
</div>
     </div>

        </>
  );
}
export default Football;