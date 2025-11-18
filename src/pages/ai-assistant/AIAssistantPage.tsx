import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from 'react-query';
import { toast } from 'sonner';

import { KeenIcon, Container } from '@/components';
import { ChatWindow } from './components/ChatWindow';
import { InputArea } from './components/InputArea';
import { QuickSuggestions } from './components/QuickSuggestions';
import { EmptyState } from './components/EmptyState';
import { deleteAiConversation, sendAiMessage } from '@/api/ai-assistant';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

const AIAssistantPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();

  const sendMessageMutation = useMutation(sendAiMessage, {
    onError: (error: any) => {
      const message = error?.response?.data?.message || error?.message || 'Failed to send message.';
      toast.error(message);
    }
  });

  const deleteConversationMutation = useMutation(deleteAiConversation, {
    onError: () => {
      toast.error('Failed to clear conversation.');
    }
  });

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await sendMessageMutation.mutateAsync({
        message: content.trim(),
        conversationId
      });

      const aiMessage: Message = {
        id: response.messageId,
        type: 'ai',
        content: response.response,
        timestamp: new Date(response.timestamp)
      };

      setConversationId(response.conversationId);
      setMessages(prev => [...prev, aiMessage]);
    } catch {
      setMessages(prev => prev.filter(message => message.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    // TODO: Implement actual voice recording
  };

  const handleClearChat = async () => {
    if (conversationId) {
      await deleteConversationMutation.mutateAsync(conversationId);
    }
    setConversationId(undefined);
    setMessages([]);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <Container className='pb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 ">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Recruiter Assistant</h1>
          <p className="text-gray-600 mt-1">Get CV tips, interview prep, or career coaching.</p>
          <nav className="flex items-center gap-2 mt-2">
            <Link to="/" className="text-sm text-gray-500 hover:text-primary">
              Home
            </Link>
            <KeenIcon icon="right" className="text-xs text-gray-400" />
            <span className="text-sm text-gray-900">AI Assistant</span>
          </nav>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-transparent rounded-lg shadow-none border-none h-[calc(100vh-200px)] flex flex-col relative ">
        {messages.length === 0 ? (
          <EmptyState onSuggestionClick={handleSuggestionClick} />
        ) : (
          <div className="flex-1 overflow-y-auto ">
            <ChatWindow 
              messages={messages} 
              isLoading={isLoading}
              isTTSEnabled={isTTSEnabled}
              onToggleTTS={() => setIsTTSEnabled(!isTTSEnabled)}
              onClearChat={handleClearChat}
            />
          </div>
        )}
        
        {/* Fixed Input Area at Bottom */}
        <div className="sticky bottom-10 bg-white border border-primary rounded-xl">
          <InputArea
            onSendMessage={handleSendMessage}
            onVoiceInput={handleVoiceInput}
            isRecording={isRecording}
            disabled={isLoading}
          />
        </div>
      </div>
    </Container>
  );
};

export { AIAssistantPage };
