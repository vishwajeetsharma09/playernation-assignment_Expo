import { api } from './api';

export const getMatchReport = async (
  matchId: number
) => {
  const response = await api.get(
    `/${matchId}/report`
  );

  return response.data;
};