
export enum DiagnosisStatus {
  NORMAL = 'reflexo-normal',
  ALTERED = 'reflexo-alterado',
  INCONCLUSIVE = 'inconclusivo'
}

export interface DiagnosisResult {
  id: string;
  status: DiagnosisStatus;
  description: string;
  confidence: number;
  timestamp: string;
  patientName: string;
  imageUri?: string;
}

export type AppScreen = 'HOME' | 'TUTORIAL' | 'CAMERA' | 'RESULT' | 'HISTORY';
