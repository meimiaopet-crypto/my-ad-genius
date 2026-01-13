
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface AdProject {
  id: string;
  name: string;
  copy: string;
  productName: string;
  aspectRatio: AspectRatio;
  baseImageUrl?: string;
  currentImageUrl?: string;
  history: string[];
}

export interface GenerationState {
  isGenerating: boolean;
  statusMessage: string;
  error?: string;
}

export enum B2BScenario {
  Office = 'Modern Office Space',
  Industrial = 'Industrial/Factory Floor',
  Retail = 'Clean Retail/Countertop',
  Conference = 'Boardroom/Conference Room',
  Outdoor = 'Professional Outdoor/Urban',
  Logistics = 'Warehouse/Logistics Center'
}
