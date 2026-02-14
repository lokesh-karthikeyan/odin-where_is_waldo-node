import { useLocation, useNavigate } from "react-router";
import { useState } from "react";
import styles from "./Game.module.css";
import Timer from "../../components/Timer/Timer";
import CharacterList from "../../components/CharacterList/CharacterList";
import Map from "../../components/Map/Map";
import SelectCharacterPopup from "../../components/SelectCharacterPopup/SelectCharacterPopup";
import SaveScorePopup from "../../components/SaveScorePopup/SaveScorePopup";
import { verifySelectedCharacter, submitScore } from "../../utils/api";

const Game = () => {
  const { state } = useLocation();
  const theme = state?.theme;
  const navigate = useNavigate();
  const [characters, setCharacters] = useState(state?.characters || []);
  const [token, setToken] = useState(state?.token);
  const [selectCharPopup, setSelectCharPopup] = useState(null);
  const [scorePopup, setScorePopup] = useState(false);
  const [toast, setToast] = useState(null);

  const handleClick = (coords) => {
    setSelectCharPopup(coords);
  };

  async function handleVerify({ character, coords }) {
    setSelectCharPopup(false);
    try {
      const result = await verifySelectedCharacter({ theme, character, coords, token });

      if (result.success) {
        setToast({ type: "success", message: `${character.name} found!` });
        setToken(result.token);
        setCharacters((prev) => {
          const updated = prev.filter((c) => c.id !== character.id);
          if (updated.length === 0) setScorePopup(true);
          return updated;
        });
      } else {
        setToast({ type: "failure", message: "Try again!" });
      }
    } catch (error) {
      console.error(error);
      setToast({ type: "error", message: "Failed to submit" });
    } finally {
      setTimeout(() => setToast(null), 2000);
    }
  }

  const handleCancel = () => {
    setScorePopup(false);
    navigate('/');
  };

  async function handleSave(username) {
    try {
      await submitScore({ themeId: theme.id, name: username, token });
      navigate("/scoreboard");
    } catch (error) {
      console.error("Failed to save score:", error);
    }
  }

  return (
    <main className={styles.main}>
      {toast && (
        <div className={`${styles.toast} ${styles[toast.type]}`}>
          <h4>{toast.message}</h4>
        </div>
      )}
      <div className={styles.gameContainer}>
        <div className={styles.firstRow}>
          <Timer />
          <CharacterList characters={characters} />
        </div>
        <Map imageUrl={theme?.imageUrl} onImageClick={handleClick} />
      </div>
      <SelectCharacterPopup
        coords={selectCharPopup}
        characters={characters}
        theme={theme}
        onClose={() => setSelectCharPopup(null)}
        onSubmit={handleVerify}
      />
      {scorePopup && (
        <SaveScorePopup onCancel={handleCancel} onSave={handleSave} />
      )}
    </main>
  );
};

export default Game;
