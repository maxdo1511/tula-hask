import apiClient from './client';
import { Profile } from '@/types';

export const profilesApi = {
  getMyProfiles: async (): Promise<Profile[]> => {
    const response = await apiClient.get('/profiles/my');
    return response.data;
  },

  getAllProfiles: async (): Promise<Profile[]> => {
    const response = await apiClient.get('/profiles');
    return response.data;
  },

  getProfile: async (id: string): Promise<Profile> => {
    const response = await apiClient.get(`/profiles/${id}`);
    return response.data;
  },

  createProfile: async (data: any): Promise<Profile> => {
    const response = await apiClient.post('/profiles', data);
    return response.data;
  },
};
