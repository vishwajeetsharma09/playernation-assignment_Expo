import { api } from './api';

export const getMatches = async () => {
  const response = await api.get('/');

  console.log(
    'MATCH API RESPONSE:',
    JSON.stringify(response.data, null, 2)
  );

  return response.data.data;
};