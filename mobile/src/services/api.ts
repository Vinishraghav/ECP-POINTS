import axios from 'axios';
import Constants from 'expo-constants';

const baseURL =
  (Constants?.expoConfig?.extra as any)?.apiUrl ||
  (Constants?.manifest?.extra as any)?.apiUrl ||
  'http://127.0.0.1:5000';

export const api = axios.create({
  baseURL,
  timeout: 10000,
});

export default api;
