import axios from 'axios';

import { API_V1_URL } from './config';
import {
  AiChatResponse,
  AiConversationMessagesResponse,
  AiConversationsResponse,
  ApiResponse
} from './types';

export interface SendAiMessagePayload {
  message: string;
  conversationId?: string;
}

export interface AiConversationsQueryParams {
  page?: number;
  limit?: number;
}

export const sendAiMessage = async (payload: SendAiMessagePayload) => {
  const { data } = await axios.post<ApiResponse<AiChatResponse>>(
    `${API_V1_URL}/ai-assistant/chat`,
    payload
  );

  return data.data;
};

export const fetchAiConversations = async (params: AiConversationsQueryParams = {}) => {
  const { data } = await axios.get<ApiResponse<AiConversationsResponse>>(
    `${API_V1_URL}/ai-assistant/conversations`,
    { params }
  );

  return data.data;
};

export const fetchAiConversationMessages = async (
  conversationId: string,
  params: AiConversationsQueryParams = {}
) => {
  const { data } = await axios.get<ApiResponse<AiConversationMessagesResponse>>(
    `${API_V1_URL}/ai-assistant/conversations/${conversationId}/messages`,
    { params }
  );

  return data.data;
};

export const deleteAiConversation = async (conversationId: string) => {
  await axios.delete<ApiResponse<{ message: string }>>(
    `${API_V1_URL}/ai-assistant/conversations/${conversationId}`
  );
};

