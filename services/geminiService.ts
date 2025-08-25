
import { GoogleGenAI } from "@google/genai";
import type { VideoConfig } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const VEO_MODEL = 'veo-2.0-generate-001';

export const generateVideo = async (
    config: VideoConfig,
    onProgress: (message: string) => void
): Promise<string> => {
    try {
        onProgress('Starting video generation process...');

        const enhancedPrompt = `
            Generate a dynamic, high-fidelity product advertisement video. 
            Emphasize realistic, cinematic motion—avoid simple zoom or pan effects.
            If the prompt includes elements like explosions, fire, or sparks, render them with maximum detail and photorealism.
            The final output should be suitable for a professional marketing campaign.
            User prompt: "${config.prompt}"
        `;

        const requestPayload: any = {
            model: VEO_MODEL,
            prompt: enhancedPrompt,
            config: {
                numberOfVideos: 1,
                aspectRatio: config.aspectRatio,
            },
        };

        if (config.imageBase64 && config.mimeType) {
            requestPayload.image = {
                imageBytes: config.imageBase64,
                mimeType: config.mimeType,
            };
        }

        onProgress('Sending request to the model...');
        let operation = await ai.models.generateVideos(requestPayload);

        onProgress('Model is processing the request...');
        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
            onProgress('Checking generation status...');
            operation = await ai.operations.getVideosOperation({ operation });
        }
        
        onProgress('Finalizing video...');
        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

        if (!downloadLink) {
            throw new Error("Video generation failed: no download link found.");
        }

        onProgress('Downloading generated video...');
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        if (!videoResponse.ok) {
            throw new Error(`Failed to download video: ${videoResponse.statusText}`);
        }

        const videoBlob = await videoResponse.blob();
        const videoUrl = URL.createObjectURL(videoBlob);
        
        onProgress('Video ready!');
        return videoUrl;

    } catch (error) {
        console.error("Error generating video:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        throw new Error(`Failed to generate video: ${errorMessage}`);
    }
};
