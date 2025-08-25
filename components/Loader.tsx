
import React from 'react';

interface LoaderProps {
  message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col justify-center items-center z-50 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-t-yellow-400 border-r-yellow-400 border-b-red-500 border-l-red-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-yellow-300 text-lg font-semibold animate-pulse">{message}</p>
    </div>
  );
};
