export enum AppScreen {
  CHARACTER_CREATOR = 'CHARACTER_CREATOR',
  MAP = 'MAP',
  LESSON_1 = 'LESSON_1',
  PRACTICE_SESSION = 'PRACTICE_SESSION',
  SESSION_RESULT = 'SESSION_RESULT',
  CERTIFICATION_TEST = 'CERTIFICATION_TEST',
  CERTIFICATE = 'CERTIFICATE',
  GRADUATION = 'GRADUATION',
  WALL_OF_WISDOM = 'WALL_OF_WISDOM',
}

export interface ClientScenario {
  id: string;
  clientName: string;
  clientAvatar: string;
  dialogue: string;
  happiness: number;
  options: {
    text: string;
    isCorrect: boolean;
    feedback?: string;
  }[];
  correctConcept: string; // e.g. "Empathy", "Unconditional Positive Regard"
}

export interface UserProgress {
  name: string;
  xp: number;
  coins: number;
  level: number;
  skinTone: string;
  outfit: string;
  faceShape: string;
}
