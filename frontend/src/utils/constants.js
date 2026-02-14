const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const IMAGE_BASE_URL = `${API_BASE_URL}/public`;

export {
  API_BASE_URL,
  IMAGE_BASE_URL
}
