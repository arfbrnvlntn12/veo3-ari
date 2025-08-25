
import React, { useRef, useState } from 'react';
import { Icon } from './Icon';

interface ImageUploaderProps {
  onImageChange: (base64: string | null, mimeType: string | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setPreview(reader.result as string);
        onImageChange(base64String, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setPreview(null);
    onImageChange(null, null);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-yellow-400 mb-2">Reference Image (Optional)</label>
      <div className="relative flex justify-center items-center w-full h-48 border-2 border-dashed border-gray-600 rounded-lg bg-gray-800 hover:border-yellow-400 transition-colors duration-300">
        {!preview && (
            <div className="text-center">
                <Icon icon="upload" className="mx-auto h-12 w-12 text-gray-500" />
                <p className="mt-2 text-sm text-gray-400">
                    <span className="font-semibold text-yellow-500">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
        )}
         <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {preview && (
          <>
            <img src={preview} alt="Image preview" className="object-contain h-full w-full rounded-md p-1" />
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-all"
              aria-label="Remove image"
            >
              <Icon icon="trash" className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
