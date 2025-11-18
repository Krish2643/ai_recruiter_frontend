import axios from 'axios';

import { API_V1_URL } from './config';
import { ApiResponse, UserModel } from '@/auth';

export const fetchCurrentUserProfile = async () => {
  const { data } = await axios.get<ApiResponse<UserModel>>(`${API_V1_URL}/users/me`);
  return data.data;
};

export const updateCurrentUserProfile = async (payload: Partial<UserModel>) => {
  const { data } = await axios.patch<ApiResponse<UserModel>>(`${API_V1_URL}/users/me`, payload);
  return data.data;
};

