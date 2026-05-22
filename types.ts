
export enum MediaType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO'
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AnalysisResult {
  isAuthentic: boolean;
  confidenceScore: number;
  explanation: string;
  detectedAnomalies: string[];
  forensicInsights: string[];
  type: MediaType;
  manipulationType?: string;
  groundingSources?: GroundingSource[];
  proofData?: {
    highlightedRegions?: string[]; // for text or regions
    timestamp?: string; // for video/audio
    visualArtifactDescription?: string;
  };
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  type: MediaType;
  result: AnalysisResult;
  fileName?: string;
}

export interface MediaInput {
  type: MediaType;
  content: string; // Base64 for files, plain text for text
  fileName?: string;
  mimeType?: string;
}
