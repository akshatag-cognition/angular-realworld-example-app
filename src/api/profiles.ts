import apiClient from './client';
import { Profile, ProfileResponse } from '../types';

export const profilesApi = {
  async get(username: string): Promise<Profile> {
    const response = await apiClient.get<ProfileResponse>(`/profiles/${username}`);
    return response.data.profile;
  },

  async follow(username: string): Promise<Profile> {
    const response = await apiClient.post<ProfileResponse>(`/profiles/${username}/follow`);
    return response.data.profile;
  },

  async unfollow(username: string): Promise<Profile> {
    const response = await apiClient.delete<ProfileResponse>(`/profiles/${username}/follow`);
    return response.data.profile;
  },
};
