import { useState } from "react";
import styles from "./SaveScorePopup.module.css";

const SaveScorePopup = ({ onCancel, onSave }) => {
  const [step, setStep] = useState("ask");
  const [username, setUsername] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSave(username);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.popupContent}>
          {step === "ask" && (
            <>
              <h3>You've found all characters!</h3>
              <p>Do you want to save your score?</p>
              <div className={styles.formActionRow}>
                <button onClick={onCancel}>No</button>
                <button onClick={() => setStep("form")}>Yes</button>
              </div>
            </>
          )}

          {step === "form" && (
            <>
              <h3>Enter your name to save score</h3>
              <form onSubmit={handleFormSubmit} className={styles.usernameForm}>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your name"
                />
                <div className={styles.formActionRow}>
                  <button type="button" onClick={onCancel}>Cancel</button>
                  <button type="submit">Save</button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SaveScorePopup;
