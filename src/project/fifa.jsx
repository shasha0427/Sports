import './fifa.css'



const Fifa = () => {
    return (
      <>
     <div className="fifa">
  <div className="fifa-title">
    <h1>Fifa World Cup</h1>
    <p>The FIFA World Cup is the most prestigious soccer tournament in the world.</p>
  </div>

  <div className="fifa-history">
    <h2>History</h2>
    <p>The FIFA World Cup was first held in 1930, and it has been held every four years since then, except during World War II.</p>
    <p>Uruguay hosted and won the inaugural tournament in 1930. The competition has grown significantly over the years, with more teams and global participation. Brazil holds the record for the most World Cup titles, having won it five times.</p>
    <p>The tournament has seen iconic moments, such as Diego Maradona's "Hand of God" goal in 1986 and Zinedine Zidane's performance in the 1998 final. It continues to be a celebration of football, uniting fans worldwide.</p>
  </div>

  <div className="fifa-rules">
    <h2>Rules</h2>
    <ul>
      <li>Each team consists of 11 players, including a goalkeeper.</li>
      <li>The match lasts 90 minutes, divided into two 45-minute halves.</li>
      <li>If the match is tied in knockout stages, extra time and penalty shootouts are used to determine the winner.</li>
      <li>Teams are allowed a maximum of 5 substitutions during regular time.</li>
      <li>Offside rules apply to prevent players from gaining an unfair advantage.</li>
      <li>Yellow and red cards are used to discipline players for fouls and misconduct.</li>
    </ul>
  </div>
</div>

      </>
        );
  }
  export default Fifa;