import axios from 'axios';

const api = axios.create({
  baseURL: "https://habit-tracker-backend-7xsx.onrender.com"

});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('habit-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('habit-token');
      localStorage.removeItem('habit-user');
      window.dispatchEvent(new Event('habit-auth-expired'));
    }
    return Promise.reject(error);
  }
);

export default api;
