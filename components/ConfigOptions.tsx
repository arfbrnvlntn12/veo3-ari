
import React from 'react';
import type { AspectRatio, Resolution } from '../types';

interface ConfigOptionsProps {
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  enableSound: boolean;
  setEnableSound: (enabled: boolean) => void;
  resolution: Resolution;
  setResolution: (res: Resolution) => void;
}

const ToggleButton = <T extends string,>({ options, selected, onChange }: { options: T[]; selected: T; onChange: (value: T) => void; }) => (
    <div className="flex bg-gray-800 rounded-md p-1">
        {options.map(option => (
            <button
                key={option}
                onClick={() => onChange(option)}
                className={`w-full px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    selected === option ? 'bg-yellow-500 text-gray-900 shadow' : 'text-gray-300 hover:bg-gray-700'
                }`}
            >
                {option}
            </button>
        ))}
    </div>
);

export const ConfigOptions: React.FC<ConfigOptionsProps> = ({
  aspectRatio,
  setAspectRatio,
  enableSound,
  setEnableSound,
  resolution,
  setResolution,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div>
        <label className="block text-sm font-medium text-yellow-400 mb-2">Aspect Ratio</label>
        <ToggleButton options={['16:9', '9:16']} selected={aspectRatio} onChange={setAspectRatio} />
      </div>
      <div>
        <label className="block text-sm font-medium text-yellow-400 mb-2">Resolution</label>
        <ToggleButton options={['720p', '1080p']} selected={resolution} onChange={setResolution} />
        <p className="text-xs text-gray-500 mt-1">*Resolution & sound are UI only; not supported by the current API version.</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-yellow-400 mb-2">Enable Sound</label>
        <div className="flex items-center h-full">
            <label htmlFor="sound-toggle" className="flex items-center cursor-pointer">
                <div className="relative">
                    <input type="checkbox" id="sound-toggle" className="sr-only" checked={enableSound} onChange={(e) => setEnableSound(e.target.checked)} />
                    <div className="block bg-gray-700 w-14 h-8 rounded-full"></div>
                    <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${enableSound ? 'translate-x-6 bg-yellow-400' : ''}`}></div>
                </div>
                <div className="ml-3 text-gray-300 font-medium">{enableSound ? 'Enabled' : 'Disabled'}</div>
            </label>
        </div>
      </div>
    </div>
  );
};
