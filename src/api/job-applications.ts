import axios from 'axios';

import { API_V1_URL } from './config';
import {
  ApiResponse,
  JobApplication,
  JobApplicationsResponse,
  JobApplicationStatus
} from './types';

export interface JobApplicationsQueryParams {
  status?: JobApplicationStatus | 'all';
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: 'date' | 'company' | 'status';
  sortOrder?: 'asc' | 'desc';
}

export type JobApplicationPayload = Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>;

export const fetchJobApplications = async (params: JobApplicationsQueryParams) => {
  const { data } = await axios.get<ApiResponse<JobApplicationsResponse>>(
    `${API_V1_URL}/job-applications`,
    {
      params: {
        ...params,
        status: params.status === 'all' ? undefined : params.status
      }
    }
  );

  return data.data;
};

export const fetchJobApplication = async (id: string) => {
  const { data } = await axios.get<ApiResponse<JobApplication>>(
    `${API_V1_URL}/job-applications/${id}`
  );

  return data.data;
};

export const createJobApplication = async (payload: JobApplicationPayload) => {
  const { data } = await axios.post<ApiResponse<JobApplication>>(
    `${API_V1_URL}/job-applications`,
    payload
  );

  return data.data;
};

export const updateJobApplication = async (id: string, payload: Partial<JobApplicationPayload>) => {
  const { data } = await axios.put<ApiResponse<JobApplication>>(
    `${API_V1_URL}/job-applications/${id}`,
    payload
  );

  return data.data;
};

export const deleteJobApplication = async (id: string) => {
  await axios.delete<ApiResponse<{ message: string }>>(`${API_V1_URL}/job-applications/${id}`);
};

export const bulkDeleteJobApplications = async (ids: string[]) => {
  await axios.delete<ApiResponse<{ message: string }>>(`${API_V1_URL}/job-applications/bulk`, {
    data: { ids }
  });
};

