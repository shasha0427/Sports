import { useNavigate } from "react-router-dom";
import './batminton.css';
 


const Shuttle = () => {
    const badminton = useNavigate();
  return (
    <>
    <h1 className="batminton__title"><h1>Badminton</h1></h1>
    <div className="batminton">
        
        <div className="bat-crd1" onClick={()=>badminton('/china')}><img id="img-china" src="bat2.png" alt="china"></img><div className="overlay-text">COL</div>
        <button className="card-button">More Info</button></div>
        <div className="bat-crd2" onClick={()=>badminton('/nbc')}><img id="img-nbc" src="bat3.png" alt="nbc"></img><div className="overlay-text">IBC</div>
        <button className="card-button">More Info</button></div>
        <div className="bat-crd3" onClick={()=>badminton('/pbl')}><img id="img-pbl" src="bat4.png" alt="pbl"></img><div className="overlay-text">PBL</div>
        <button className="card-button">More Info</button></div>
        
    </div>
    <div className="badminton">
    <h1>Badminton</h1>
    <p>Badminton is a fast-paced sport played with a shuttlecock and rackets. It can be played in singles or doubles format. The objective is to hit the shuttlecock over the net and into the opponent's side of the court, aiming to score points by landing the shuttlecock in the opponent's court or forcing them to make an error.</p>
    <h2>Rules</h2>
    <ul>
        <li>Each match consists of three games to 21 points.</li>
        <li>Players must serve diagonally to the opponent's service box.</li>
        <li>The shuttlecock must not touch the ground or go out of bounds.</li>
        <li>A point is scored when the opponent fails to return the shuttlecock or makes a fault.</li>
        <li>In doubles, the serve alternates between the two teams, with each team having one serve per round.</li>
    </ul>
    <h2>History</h2>
    <p>Badminton is believed to have originated in ancient civilizations, with versions of the game played in Greece, China, and India. The modern form of badminton was developed in British India during the mid-19th century. It was introduced to the world as a competitive sport in England in the 1870s.</p>
</div>

    </>
  );
}
export default Shuttle;