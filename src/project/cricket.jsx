import './homedata.css';
import { useNavigate } from 'react-router-dom';




const Cricket = () => {
    const cricket = useNavigate();
    return (
        <>
        <h1 className="cricket__title"><h1>Cricket</h1></h1>
        <div className="cricket">
            
        <div className="crc-crd1 " onClick={() => cricket('/test')}>
                    <img id="img-test" src="test1.png" alt="Test" />
                    <div className="overlay-text">TEST</div><button className="crd-button">More Info</button>
                </div>
                <div className="crc-crd2 " onClick={() => cricket('/odi')}>
                    <img id="img-odi" src="odi1.png" alt="odi" />
                    <div className="overlay-text">ODI</div><button className="crd-button">More Info</button>
                </div>
                <div className="crc-crd3 " onClick={() => cricket('/ipl')}>
                    <img id="img-ipl" src="ipl.png" alt="ipl" />
                    <div className="overlay-text">IPL</div><button className="crd-button">More Info</button>
                </div>
            
        </div>
        <div className="cricket-info">
    <h1>Cricket Overview</h1>
    <p>Cricket is a popular bat-and-ball sport played between two teams of eleven players each. It is one of the oldest and most widely played sports in the world, especially in countries like India, Australia, England, and Pakistan.</p>

    <h2>Types of Cricket</h2>
    <ul>
        <li><strong>Test Cricket:</strong> Played over five days with each team having two innings.</li>
        <li><strong>One Day International (ODI):</strong> A limited-overs format where each team plays 50 overs.</li>
        <li><strong>Twenty20 (T20):</strong> A fast-paced format with each team playing 20 overs.</li>
    </ul>

    <h2>Key Elements of Cricket</h2>
    <ul>
        <li><strong>The Bat:</strong> Made of wood, used to hit the ball.</li>
        <li><strong>The Ball:</strong> A hard ball made of leather, used for bowling and batting.</li>
        <li><strong>The Pitch:</strong> A rectangular 22-yard area where the game is played.</li>
        <li><strong>The Wickets:</strong> Consist of three stumps and two bails at each end of the pitch.</li>
    </ul>
</div>

        </>
    );
}
export default Cricket;