import { api } from './api';

export const getPlayer = async (
  playerId: number
) => {
  const response = await api.get(
    `/players/${playerId}`
  );

  return response.data;
};