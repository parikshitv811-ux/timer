// Re-exporting professional AudioManager singleton for backward compatibility
import { audioManager } from './audio/AudioManager';
export const soundEngine = audioManager;
export { audioManager };
