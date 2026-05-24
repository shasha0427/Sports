
import './pl.css'


const Fifa = () => {
    return (
      <>
      <div className="premier-league">
  <div className="premier-league-title">
    <h1>Premier League</h1>
    <p>The Premier League is the top level of the English football league system.</p>
  </div>

  <div className="premier-league-rules">
    <h2>Rules</h2>
    <ul>
      <li>Each team plays 38 matches in a season.</li>
      <li>Three points are awarded for a win, one for a draw, and none for a loss.</li>
      <li>The team with the most points at the end of the season wins the league.</li>
      <li>If two or more teams have the same points, goal difference is used as a tiebreaker.</li>
      <li>The bottom three teams are relegated to the EFL Championship.</li>
    </ul>
  </div>

  <div className="premier-league-history">
    <h2>History</h2>
    <p>The Premier League was founded in 1992, replacing the Football League First Division as the top tier of English football.</p>
    <p>It is one of the most-watched sports leagues in the world, with matches broadcast in over 200 countries.</p>
    <p>Manchester United holds the record for the most Premier League titles, with 13 championships as of 2023.</p>
  </div>
</div>

      </>
        );
  }
  export default Fifa;