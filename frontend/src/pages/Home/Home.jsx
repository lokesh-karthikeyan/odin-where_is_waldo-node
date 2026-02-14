import { useState } from 'react';
import { useNavigate } from 'react-router';
import { getThemeData } from '../../utils/api.js';
import { IMAGE_BASE_URL } from '../../utils/constants.js';
import RadioInput from '../../components/RadioInput/RadioInput';
import styles from './Home.module.css';

const Home = () => {
  const [theme, setTheme] = useState('summer');
  const navigate = useNavigate();

  const handleThemeChange = (event) => setTheme(event.target.value);
  const isSummer = () => theme === 'summer';
  const isWinter = () => theme === 'winter';

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const data = await getThemeData(theme);
      const { theme: themeInfo, characters, token } = data;
      const transformedTheme = { ...themeInfo, imageUrl: `${IMAGE_BASE_URL}${themeInfo.imagePath}` };
      const transformedCharacters = characters.map((c) => ({ ...c, imageUrl: `${IMAGE_BASE_URL}${c.imagePath}` })).sort((a, b) => a.name.localeCompare(b.name));;

      navigate(`game/${theme}`, { state: { theme: transformedTheme, characters: transformedCharacters, token } });
    } catch (error) {
      console.error(error);
      alert("Server is likely offline.");
    }
  };

  return (
    <div className={styles.homeScreen}>
      <h1>Where's Waldo?</h1>

      <section className={styles.themeContainer}>
        <h3>Select theme</h3>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formRow}>
            <RadioInput label="Summer Beach" name="theme" value="summer" checked={isSummer()} onChange={handleThemeChange} />
            <RadioInput label="Winter Wonderland" name="theme" value="winter" checked={isWinter()} onChange={handleThemeChange} />
          </div>

          <button type="submit">Begin</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
