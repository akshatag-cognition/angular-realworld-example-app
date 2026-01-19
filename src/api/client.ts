import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { jwtUtils } from '../utils/jwt';
import { Errors } from '../types';

const API_URL = 'https://api.realworld.show/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = jwtUtils.getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError<Errors>) => {
    if (error.response?.data) {
      return Promise.reject(error.response.data);
    }
    return Promise.reject(error);
  },
);

export default apiClient;
