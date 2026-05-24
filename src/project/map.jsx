
import './map.css'



const Map = () => {
    
  return (
   <>
    <div className="map">
    
    <div className="map-div1"> 
    <h1 id="reg">Regional-Centers</h1>
     <img src="map.png" alt="map" />
    </div>
    <div className="map-div2"> 
        <h1 id="reg1">Key - States</h1>
        <div className="states">
            <div className="states-child1">
                <div id='first'><h1>9000+</h1><p>ATHLETS</p></div>
                <div id='first-a'><h1>1000+</h1><p>COACHES</p></div>
            </div>
            <div className="states-child1">
                <div id='sec'><h1>180+</h1><p>TRAINING CENTERS</p></div>
                <div id='sec-a'><h1>12</h1><p>REGIONAL CENTERS</p></div>
            </div>
            <div className="states-child1">
                <div id='thr'><h1>04</h1><p>PROMOTIONAL SCHEMES</p></div>
                <div id='thr-a'><h1>20+</h1><p>NCOES</p></div>
            </div>
        </div>
     </div>
    </div>

   </>
  );
}
export default Map;