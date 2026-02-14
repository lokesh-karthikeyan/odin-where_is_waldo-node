import { useState } from "react";
import styles from "./SelectCharacterPopup.module.css";

const SelectCharacterPopup = ({ coords, characters, onClose, onSubmit }) => {
  if (!coords) return null;

  const [selectedChar, setSelectedChar] = useState(null);

  const handleSubmission = (event) => {
    event.preventDefault();

    if (!selectedChar) return;

    const normalizedCoords = { x: coords.xPct / 100, y: coords.yPct / 100 };
    const char = characters.find((c) => c.name === selectedChar);
    if (!char) return;

    onSubmit({ character: char, coords: normalizedCoords });
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.popupContent}>
          <h3>Which character did you find?</h3>
          <form className={styles.characterForm}>
            <div className={styles.characterRow}>
              {characters?.map((char) => (
                <label key={char.id} className={styles.characterOption}>
                  <div className={styles.charImageContainer}>
                    <img
                      src={char.imageUrl}
                      alt={char.name}
                      className={styles.characterImage}
                    />
                  </div>
                  <div className={styles.input}>
                    <input
                      type="radio"
                      name="character"
                      value={char.name}
                      checked={selectedChar === char.name}
                      onChange={(e) => setSelectedChar(e.target.value)}
                      className={styles.radioInput}
                    />
                    <span>{char.name}</span>
                  </div>
                </label>
              ))}
            </div>
            <div className={styles.formActionRow}>
              <button onClick={onClose}>Cancel</button>
              <button onClick={handleSubmission}>Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SelectCharacterPopup;
