
import React from 'react';
import { Icon } from './Icon';

interface VideoPlayerProps {
  videoUrl: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
  return (
    <div className="w-full space-y-4">
      <h3 className="text-2xl font-bold text-yellow-400">Your Masterpiece is Ready!</h3>
      <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-lg border-2 border-yellow-500">
        <video src={videoUrl} controls autoPlay loop className="w-full h-full" />
      </div>
      <a
        href={videoUrl}
        download="generated-video.mp4"
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500"
      >
        <Icon icon="download" className="w-6 h-6" />
        Download Video
      </a>
    </div>
  );
};
