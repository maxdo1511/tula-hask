import apiClient from './client';

export interface TestingStatus {
  userId: string;
  userName: string;
  completed: boolean;
  progress: number;
  completedSections?: number;
  totalSections?: number;
  assessmentDate?: string;
  message: string;
}

export const employeeApi = {
  // Получить мой профиль
  getMyProfile: async () => {
    const response = await apiClient.get('/employee/profile');
    return response.data;
  },

  // Обновить мой профиль (результаты тестирования)
  updateMyProfile: async (profileData: any) => {
    const response = await apiClient.put('/employee/profile', profileData);
    return response.data;
  },

  // Получить мою команду
  getMyTeam: async () => {
    const response = await apiClient.get('/employee/team');
    return response.data;
  },

  // Получить статус тестирования
  getTestingStatus: async (): Promise<TestingStatus> => {
    const response = await apiClient.get('/employee/testing-status');
    return response.data;
  },
};
