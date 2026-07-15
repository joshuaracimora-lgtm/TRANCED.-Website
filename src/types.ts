export interface Equipment {
  id: string;
  name: string;
  category: 'Lighting' | 'Audio' | 'Staging';
  description: string;
  specs: string[];
  imageUrl: string;
  dailyRate?: number;
}

export interface LightingCue {
  colorPalette: string[];
  intensity: string;
  movementType: string;
  equipmentSuggested: string[];
  vibeDescription: string;
}
