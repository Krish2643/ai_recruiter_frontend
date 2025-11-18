import { KeenIcon } from '@/components';
import { QuickSuggestions } from './QuickSuggestions';
import {toAbsoluteUrl} from '@/utils/Assets';

interface EmptyStateProps {
  onSuggestionClick: (suggestion: string) => void;
}

const EmptyState = ({ onSuggestionClick }: EmptyStateProps) => {
  return (
    <div className="flex-1 flex flex-col mb-6">
      {/* Header with AI Assistant Icon */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Animated AI Icon */}
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-primary to-blue-500 rounded-full flex items-center justify-center shadow-lg ">
          {/*   <KeenIcon icon="abstract-24 " className="text-white text-3xl" /> */}
            <img src={toAbsoluteUrl('/media/app/logo-off.png')}  width={40} height={40}  />
          </div>
          {/* Floating dots animation */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-ping"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>

        {/* Welcome Message */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Hi! I'm your AI Recruiter Assistant
          </h2>
          <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
            I can help you with CV reviews, interview preparation, career coaching, 
            and job search strategies. What would you like to work on today?
          </p>
        </div>

        {/* Quick Suggestions */}
        <QuickSuggestions onSuggestionClick={onSuggestionClick} />

        {/* Features Highlight */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <KeenIcon icon="document" className="text-blue-600 text-sm" />
            </div>
            <div>
              <div className="font-medium text-sm text-gray-900">CV Review</div>
              <div className="text-xs text-gray-600">Get expert feedback</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <KeenIcon icon="question" className="text-green-600 text-sm" />
            </div>
            <div>
              <div className="font-medium text-sm text-gray-900">Interview Prep</div>
              <div className="text-xs text-gray-600">Practice questions</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <KeenIcon icon="heart" className="text-purple-600 text-sm" />
            </div>
            <div>
              <div className="font-medium text-sm text-gray-900">Career Coaching</div>
              <div className="text-xs text-gray-600">Personal guidance</div>
            </div>
          </div>
        </div>

        {/* Voice Features Notice */}
        {/* <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 text-blue-700 text-sm">
            <KeenIcon icon="microphone" className="text-sm" />
            <span className="font-medium">Voice Input Available</span>
          </div>
          <p className="text-blue-600 text-xs mt-1">
            Click the microphone button to speak your questions
          </p>
        </div> */}
      </div>
    </div>
  );
};

export { EmptyState };
