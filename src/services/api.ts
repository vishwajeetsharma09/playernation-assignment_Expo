import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://playernation-assignment-backend.vercel.app/api/matches',
  timeout: 10000,
});