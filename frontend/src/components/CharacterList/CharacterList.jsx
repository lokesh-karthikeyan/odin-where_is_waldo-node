import styles from "./CharacterList.module.css";

const CharacterList = ({ characters }) => {
  return (
    <div className={styles.characterList}>
      {characters?.map(char => (
        <div key={char.id} className={styles.characterCard}>
          <img
            src={char.imageUrl}
            alt={char.name}
            className={styles.characterImage}
          />
          <p>{char.name}</p>
        </div>
      ))}
    </div>
  );
};

export default CharacterList;
