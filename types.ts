
export type AspectRatio = '16:9' | '9:16';
export type Resolution = '720p' | '1080p';

export interface VideoConfig {
  prompt: string;
  imageBase64: string | null;
  mimeType: string | null;
  aspectRatio: AspectRatio;
  enableSound: boolean;
  resolution: Resolution;
}
