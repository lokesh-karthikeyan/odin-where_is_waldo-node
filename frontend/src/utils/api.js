import { API_BASE_URL } from "./constants.js";

async function getThemeData(themeName) {
  const response = await fetch(`${API_BASE_URL}/v1/themes/${themeName}`);
  if (!response.ok) throw new Error('Failed to fetch theme');

  return response.json();
}

async function verifySelectedCharacter({ theme, character, coords, token }) {
  try {
    const formData = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        characterId: character.id,
        themeId: theme.id,
        coords,
        token,
      }),
    };
    const response = await fetch(`${API_BASE_URL}/v1/character_locations/verify-location`, formData);
    if (!response.ok) throw new Error("Failed to verify location");

    return response.json();
  } catch (error) {
    console.error(error);
    throw Error;
  }
}

async function submitScore({ themeId, name, token }) {
  try {
    const formData = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ themeId, name, token }),
    }

    const response = await fetch(`${API_BASE_URL}/v1/scores/create`, formData);
    if (!response.ok) throw new Error("Failed to save score");

    return response.json();
  } catch (error) {
    console.error("Error submitting score:", error);
    throw error;
  }
}

async function getScores() {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/scores`);
    if (!response.ok) throw new Error("Failed to fetch scores");
    return response.json();
  } catch (error) {
    console.error("Error fetching scores:", error);
    throw error;
  }
}

export {
  getThemeData,
  verifySelectedCharacter,
  submitScore,
  getScores,
}
