import { ReactNode } from 'react';

interface IBlurredBackgroundProps {
  children: ReactNode;
  className?: string;
}

const BlurredBackground = ({ children, className = '' }: IBlurredBackgroundProps) => {
  return (
    <div className={`relative min-h-screen w-full ${className}`}>
      {/* Background with blur effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-green-50" />
        
        {/* Blurred mirror effects */}
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Large blurred circles for mirror effect */}
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl" />
          <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-r from-green-200/30 to-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-gradient-to-r from-pink-200/30 to-purple-200/30 rounded-full blur-3xl" />
          
          {/* Additional smaller blur effects */}
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-r from-cyan-200/20 to-blue-200/20 rounded-full blur-2xl" />
          <div className="absolute top-1/3 right-1/4 w-56 h-56 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-2xl" />
        </div>
        
        {/* Subtle overlay for depth */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[0.5px]" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};

export { BlurredBackground, type IBlurredBackgroundProps };
