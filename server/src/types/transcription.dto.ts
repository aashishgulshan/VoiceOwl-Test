export interface TranscriptionRequestDTO {
  audioUrl: string;
}

export interface TranscriptionResponseDTO {
  id: string;
  audioUrl: string;
  transcription: string;
  source: string;
  createdAt: Date;
}
