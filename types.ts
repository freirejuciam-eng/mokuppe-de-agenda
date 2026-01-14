
export interface MockupSettings {
  frontCover: string | null;
  backCover: string | null;
  ringColor: string;
  spineColor: string;
  isFlipped: boolean;
  angle: number;
}

export type RingColor = 'silver' | 'gold' | 'black' | 'copper';

export interface AIAnalysis {
  colorPalette: string[];
  suggestions: string[];
  mood: string;
}
