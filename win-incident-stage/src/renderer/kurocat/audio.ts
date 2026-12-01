/** Silent no-op audio shim for embedded KuroCat 2D canvas. */

export const catAudio = {
  playBoopSneeze(): void {},
  playDizzy(): void {},
  playSoftLand(): void {},
  playTailFlick(_yowl?: boolean, _onEnded?: () => void): void {},
  playTreatFinish(): void {},
  playTreatLick(): void {},
  playTreatSwat(): void {},
  setPurrIntensity(_intensity: number, _tone?: 'normal' | 'chin' | 'knead'): void {},
};

export function sampleTailYowlMouth(_now?: number): { open: number; width: number } {
  return { open: 0, width: 0 };
}
