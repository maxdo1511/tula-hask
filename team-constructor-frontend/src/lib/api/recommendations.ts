import apiClient from './client';
import { Recommendation } from '@/types';

export const recommendationsApi = {
  generateRecommendations: async (teamId: string): Promise<Recommendation[]> => {
    const response = await apiClient.post(`/recommendations/generate?teamId=${teamId}`);
    return response.data;
  },

  getTeamRecommendations: async (teamId: string): Promise<Recommendation[]> => {
    const response = await apiClient.get(`/recommendations?teamId=${teamId}`);
    return response.data;
  },
};
