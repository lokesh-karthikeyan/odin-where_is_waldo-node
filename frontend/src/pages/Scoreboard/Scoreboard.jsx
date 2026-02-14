import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getScores } from "../../utils/api";
import styles from "./Scoreboard.module.css";
import formatDuration from "../../utils/time";

const Scoreboard = () => {
  const [scores, setScores] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadScores() {
      try {
        const data = await getScores();
        setScores(data.scores || []);
      } catch (error) {
        console.error(error);
      }
    }
    loadScores();
  }, []);

  return (
    <main className={styles.container}>
      <h2 className={styles.title}>Scoreboard</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Player</th>
            <th>Theme</th>
            <th>Duration (s)</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score) => (
            <tr key={score.id}>
              <td>{score.name}</td>
              <td>{score.themeName}</td>
              <td>{formatDuration(score.duration)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className={styles.button} onClick={() => navigate("/")}>
        Back to Home
      </button>
    </main>
  );
};

export default Scoreboard;
