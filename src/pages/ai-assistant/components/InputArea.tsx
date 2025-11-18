import { useState, useRef, useEffect } from 'react';
import { KeenIcon } from '@/components';
import { Button } from '@/components/ui/button';

interface InputAreaProps {
  onSendMessage: (message: string) => void;
  onVoiceInput: () => void;
  isRecording: boolean;
  disabled: boolean;
}

const InputArea = ({ onSendMessage, onVoiceInput, isRecording, disabled }: InputAreaProps) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 80)}px`;
    }
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      // Handle file upload logic here
      console.log('Selected files:', files);
      // You can add file processing logic here
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  return (
    <div className=" p-6 pb-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Main Input Container with Rainbow Border */}
        <div className="relative">
          {/* Primary Color Border */}
      
            <div className="w-full h-full bg-white rounded-2xl">
              {/* Text Input Area */}
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={handleFileClick}
                    className="w-8 h-8 rounded-full border border-primary text-primary hover:bg-primary hover:text-white"
                    title="Attach file"
                  >
                    <KeenIcon icon="plus" className="text-sm" />
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Who are you looking for?"
                    className="w-full resize-none border-0 outline-none bg-transparent text-gray-900 placeholder:text-gray-500 text-base"
                    rows={1}
                    disabled={disabled}
                    style={{ minHeight: '24px', maxHeight: '40px' }}
                  />
                </div>
              </div>
            </div>
       
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center justify-end gap-3">
          {/* Voice Input Button */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onVoiceInput}
            disabled={disabled}
            className={`w-14 h-14 rounded-full border-2 ${
              isRecording 
                ? 'border-red-500 bg-red-50 text-red-600 animate-pulse' 
                : 'border-blue-200 bg-white text-gray-600 hover:bg-blue-50'
            }`}
            title={isRecording ? 'Stop recording' : 'Start voice input'}
          >
            <KeenIcon 
              icon={isRecording ? "cross" : "abstract-45"} 
              className="text-xl" 
            />
          </Button>

          {/* Send Button */}
          <Button
            type="submit"
            disabled={!message.trim() || disabled}
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            title="Send message"
          >
            <KeenIcon icon="arrow-right" className="text-xl text-white" />
          </Button>
        </div>
      </form>

      {/* Recording Indicator */}
      {isRecording && (
        <div className="mt-2 flex items-center gap-2 text-red-500 text-sm">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <span>Recording... Click to stop</span>
        </div>
      )}

      {/* Keyboard Shortcuts Help */}
     {/*  <div className="mt-2 text-xs text-gray-500">
        Press <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Enter</kbd> to send, 
        <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs ml-1">Shift+Enter</kbd> for new line
      </div> */}

      {/* Pagination Dots */}
      {/* <div className="mt-4 flex items-center justify-center gap-2">
        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
        <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div> */}
    </div>
  );
};

export { InputArea };
