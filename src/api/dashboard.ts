import axios from 'axios';

import { API_V1_URL } from './config';
import { ApiResponse, DashboardStats } from './types';

export const fetchDashboardStats = async () => {
  const { data } = await axios.get<ApiResponse<DashboardStats>>(`${API_V1_URL}/dashboard/stats`);
  return data.data;
};

