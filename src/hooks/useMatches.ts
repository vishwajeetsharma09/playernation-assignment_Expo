import { useQuery } from '@tanstack/react-query';
import { getMatches } from '../services/matchService';

export const useMatches = () => {
  return useQuery({
    queryKey: ['matches'],
    queryFn: getMatches,
  });
};