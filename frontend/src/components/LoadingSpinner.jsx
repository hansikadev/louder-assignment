import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        
        {/* Inner ring */}
        <div className="absolute top-2 left-2 w-12 h-12 border-4 border-primary-100 border-b-primary-500 rounded-full animate-spin-slow"></div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-lg font-semibold text-gray-700 animate-pulse">
          AI is planning your perfect event...
        </p>
        <p className="text-sm text-gray-500 mt-2">
          This may take a few moments
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
