import apiClient from './client';
import { Team } from '@/types';

export const teamsApi = {
  getMyTeams: async (): Promise<Team[]> => {
    const response = await apiClient.get('/teams');
    return response.data;
  },

  getTeam: async (id: string): Promise<Team> => {
    const response = await apiClient.get(`/teams/${id}`);
    return response.data;
  },

  createTeam: async (data: { name: string; description?: string }): Promise<Team> => {
    const response = await apiClient.post('/teams', data);
    return response.data;
  },

  addMember: async (teamId: string, data: { profileId: string; roleInTeam?: string }): Promise<Team> => {
    const response = await apiClient.post(`/teams/${teamId}/members`, data);
    return response.data;
  },

  removeMember: async (teamId: string, memberId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}/members/${memberId}`);
  },
};
