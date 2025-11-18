import axios from 'axios';

import { API_V1_URL } from './config';
import {
  ApiResponse,
  DocumentItem,
  DocumentStatusSummary,
  DocumentsResponse
} from './types';

export interface DocumentQueryParams {
  type?: DocumentItem['type'] | 'all';
  page?: number;
  limit?: number;
}

export interface DocumentUploadPayload {
  file: File;
  name?: string;
  type: DocumentItem['type'];
  onUploadProgress?: (progress: number) => void;
}

export const fetchDocuments = async (params: DocumentQueryParams) => {
  const { data } = await axios.get<ApiResponse<DocumentsResponse>>(`${API_V1_URL}/documents`, {
    params: {
      ...params,
      type: params.type === 'all' ? undefined : params.type
    }
  });

  return data.data;
};

export const fetchDocument = async (id: string) => {
  const { data } = await axios.get<ApiResponse<DocumentItem>>(`${API_V1_URL}/documents/${id}`);
  return data.data;
};

export const fetchDocumentStatus = async () => {
  const { data } = await axios.get<ApiResponse<DocumentStatusSummary>>(
    `${API_V1_URL}/documents/status`
  );

  return data.data;
};

export const uploadDocument = async ({ file, name, type, onUploadProgress }: DocumentUploadPayload) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('name', name ?? file.name);
  formData.append('type', type);

  const { data } = await axios.post<ApiResponse<DocumentItem>>(`${API_V1_URL}/documents`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    onUploadProgress: event => {
      if (onUploadProgress && event.total) {
        onUploadProgress(Math.round((event.loaded / event.total) * 100));
      }
    }
  });

  return data.data;
};

export const updateDocument = async (
  id: string,
  payload: Partial<Pick<DocumentItem, 'name' | 'type'>>
) => {
  const { data } = await axios.put<ApiResponse<DocumentItem>>(
    `${API_V1_URL}/documents/${id}`,
    payload
  );

  return data.data;
};

export const deleteDocument = async (id: string) => {
  await axios.delete<ApiResponse<{ message: string }>>(`${API_V1_URL}/documents/${id}`);
};

export const downloadDocument = async (id: string) => {
  const response = await axios.get(`${API_V1_URL}/documents/${id}/download`, {
    responseType: 'blob'
  });

  return response.data as Blob;
};

