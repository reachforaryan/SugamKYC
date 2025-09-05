export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export interface DocumentType {
  id: string;
  name: string;
  nativeName: string;
  icon: string;
  color: string;
}

export interface KYCStep {
  id: string;
  name: string;
  nativeName: string;
  progress: number;
}

export interface ProcessingStep {
  id: string;
  name: string;
  nativeName: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
}

export interface VerificationResult {
  id: string;
  name: string;
  documentType: string;
  timestamp: string;
  status: 'verified' | 'failed';
  referenceNumber: string;
}
