import { KeenIcon } from '@/components';
import { Button } from '@/components/ui/button';

interface QuickSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void;
}

const QuickSuggestions = ({ onSuggestionClick }: QuickSuggestionsProps) => {
  const suggestions = [
    {
      id: 'cv-review',
      icon: 'document',
      text: 'Review my CV',
      color: 'bg-pink-100 text-pink-700 hover:bg-pink-200',
      description: 'Get feedback on your resume'
    },
    {
      id: 'interview-prep',
      icon: 'question',
      text: 'Mock interview',
      color: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
      description: 'Practice interview questions'
    },
    {
      id: 'motivation',
      icon: 'heart',
      text: 'Motivation',
      color: 'bg-green-100 text-green-700 hover:bg-green-200',
      description: 'Get career motivation'
    },
    {
      id: 'job-search',
      icon: 'search',
      text: 'Job search tips',
      color: 'bg-orange-100 text-orange-700 hover:bg-orange-200',
      description: 'Learn job search strategies'
    },
    {
      id: 'career-advice',
      icon: 'star',
      text: 'Career advice',
      color: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
      description: 'Get professional guidance'
    },
    {
      id: 'skills-assessment',
      icon: 'chart',
      text: 'Skills assessment',
      color: 'bg-teal-100 text-teal-700 hover:bg-teal-200',
      description: 'Evaluate your skills'
    }
  ];

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Start</h3>
        <p className="text-gray-600 text-sm">Choose a topic to get started with your AI assistant</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion.id}
            variant="outline"
            className={`h-auto p-4 flex flex-col items-center gap-2 text-left ${suggestion.color} border-0 shadow-sm hover:shadow-md transition-all duration-200`}
            onClick={() => onSuggestionClick(suggestion.text)}
          >
            <div className="flex items-center gap-2 w-full">
              <div className="p-2 rounded-lg bg-white/50">
                <KeenIcon icon={suggestion.icon} className="text-lg" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{suggestion.text}</div>
                <div className="text-xs opacity-75">{suggestion.description}</div>
              </div>
            </div>
          </Button>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm">
          Or type your own question in the input field below
        </p>
      </div>
    </div>
  );
};

export { QuickSuggestions };
