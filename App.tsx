
import React, { useState, useEffect, useCallback } from 'react';
import type { AspectRatio, Resolution, VideoConfig } from './types';
import { generateVideo } from './services/geminiService';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ConfigOptions } from './components/ConfigOptions';
import { Loader } from './components/Loader';
import { VideoPlayer } from './components/VideoPlayer';
import { Icon } from './components/Icon';
import { LOADING_MESSAGES } from './constants';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [enableSound, setEnableSound] = useState<boolean>(false);
  const [resolution, setResolution] = useState<Resolution>('1080p');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingMessage(LOADING_MESSAGES[0]);
      let messageIndex = 0;
      interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % LOADING_MESSAGES.length;
        setLoadingMessage(LOADING_MESSAGES[messageIndex]);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);


  const handleImageChange = useCallback((newImageBase64: string | null, newMimeType: string | null) => {
    setImageBase64(newImageBase64);
    setMimeType(newMimeType);
  }, []);

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) {
      setError('Prompt cannot be empty.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);

    const config: VideoConfig = {
      prompt,
      imageBase64,
      mimeType,
      aspectRatio,
      enableSound,
      resolution,
    };
    
    try {
        const url = await generateVideo(config, (message) => {
             // This is an alternative way to update loading message
             // if more granular progress is available from the service
             // setLoadingMessage(message); 
        });
        setGeneratedVideoUrl(url);
    } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {isLoading && <Loader message={loadingMessage} />}
        <Header />
        <main className="mt-8 space-y-8 p-8 bg-gray-800 bg-opacity-50 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-lg">
          
          {!generatedVideoUrl && (
            <div className="space-y-8">
              <div>
                <label htmlFor="prompt" className="block text-lg font-medium text-yellow-400 mb-2">
                  Your Creative Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A cinematic shot of a new sneaker splashing through a puddle of liquid gold, with glowing neon details."
                  className="w-full h-32 p-4 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors duration-300 resize-none"
                />
              </div>

              <ImageUploader onImageChange={handleImageChange} />

              <ConfigOptions 
                aspectRatio={aspectRatio}
                setAspectRatio={setAspectRatio}
                enableSound={enableSound}
                setEnableSound={setEnableSound}
                resolution={resolution}
                setResolution={setResolution}
              />

              {error && <div className="p-4 bg-red-900 border border-red-700 text-red-300 rounded-md">{error}</div>}

              <button
                onClick={handleGenerateVideo}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-red-600 text-white text-xl font-bold rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
              >
                <Icon icon="play" className="w-8 h-8"/>
                Generate Video
              </button>
            </div>
          )}

          {generatedVideoUrl && (
              <div className="flex flex-col items-center space-y-6">
                <VideoPlayer videoUrl={generatedVideoUrl} />
                 <button
                    onClick={() => {
                        setGeneratedVideoUrl(null);
                        setError(null);
                    }}
                    className="w-full px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-yellow-400"
                >
                    Create Another Video
                </button>
              </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
