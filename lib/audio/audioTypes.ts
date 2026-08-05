// Type definitions for Professional ChronoForm Audio Architecture

export type AudioCategory = 'FOCUS' | 'BREAK' | 'ALERT';

export interface AudioTrack {
  id: string;
  name: string;
  category: AudioCategory;
  src: string; // Relative path under /audio/
  duration?: string;
  loop?: boolean;
}

export interface AudioSettings {
  selectedFocusSound: string;
  selectedBreakSound: string;
  selectedAlertSound: string;
  volume: number; // 0.0 to 1.0
  isMuted: boolean;
  audioEnabled: boolean;
}
