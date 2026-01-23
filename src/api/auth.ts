import apiClient from './client';
import { User, UserResponse, LoginCredentials, RegisterCredentials, UpdateUser } from '../types';

export const authApi = {
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await apiClient.post<UserResponse>('/users/login', {
      user: credentials,
    });
    return response.data.user;
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    const response = await apiClient.post<UserResponse>('/users', {
      user: credentials,
    });
    return response.data.user;
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<UserResponse>('/user');
    return response.data.user;
  },

  async updateUser(user: UpdateUser): Promise<User> {
    const response = await apiClient.put<UserResponse>('/user', { user });
    return response.data.user;
  },
};
