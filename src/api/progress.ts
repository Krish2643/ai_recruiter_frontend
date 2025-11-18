import axios from 'axios';

import { API_V1_URL } from './config';
import {
  ApiResponse,
  ProgressActivityResponse,
  ProgressChartsResponse,
  ProgressKpiResponse
} from './types';

export interface ProgressQueryParams {
  dateRange?: '7' | '30' | '90' | '365' | 'all';
  status?: 'Applied' | 'Interview' | 'Offer' | 'Rejected' | 'all';
}

export interface ProgressActivityQueryParams extends ProgressQueryParams {
  limit?: number;
}

export const fetchProgressKpis = async (params: ProgressQueryParams) => {
  const { data } = await axios.get<ApiResponse<ProgressKpiResponse>>(`${API_V1_URL}/progress/kpis`, {
    params
  });

  return data.data;
};

export const fetchProgressCharts = async (params: ProgressQueryParams) => {
  const { data } = await axios.get<ApiResponse<ProgressChartsResponse>>(
    `${API_V1_URL}/progress/charts`,
    { params }
  );

  return data.data;
};

export const fetchProgressActivity = async (params: ProgressActivityQueryParams) => {
  const { data } = await axios.get<ApiResponse<ProgressActivityResponse>>(
    `${API_V1_URL}/progress/activity`,
    { params }
  );

  return data.data;
};

