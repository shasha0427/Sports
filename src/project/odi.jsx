import './odi.css'



const Odi = () => {
  return (
   <>
   <div className="odi">
  <div className="odi-title">
    <h1>ODI Cricket</h1>
    <p>ODI cricket is a limited overs format of the sport of cricket.</p>
  </div>

  <div className="odi-rules">
    <h2>Rules</h2>
    <ul>
      <li>Each team plays a maximum of 50 overs.</li>
      <li>Each bowler can bowl a maximum of 10 overs.</li>
      <li>The team with the most runs at the end of the match wins.</li>
      <li>Fielding restrictions apply during powerplay overs.</li>
      <li>In case of a tie, a Super Over may be used to determine the winner.</li>
      <li>Duckworth-Lewis-Stern (DLS) method is used in rain-affected matches.</li>
    </ul>
  </div>

  <div className="odi-history">
    <h2>History</h2>
    <p>ODI cricket was first played in 1971 between Australia and England.</p>
    <p>The format gained popularity with the introduction of the Cricket World Cup in 1975.</p>
    <p>It is now one of the most popular formats of cricket worldwide.</p>
    <p>Over the years, ODI cricket has seen many memorable matches and legendary players.</p>
    <p>Innovations like colored clothing, white balls, and day-night matches were introduced in ODIs.</p>
  </div>
</div>

   </>
  );
}
export default Odi;