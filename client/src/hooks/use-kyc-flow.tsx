import { useState, useCallback } from 'react';
import { Language, DocumentType, ProcessingStep, VerificationResult } from '@/types/kyc';

export const useKYCFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<DocumentType | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [faceImage, setFaceImage] = useState<string | null>(null);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([
    { id: 'document', name: 'Document Check', nativeName: 'दस्तावेज़ जांच', status: 'pending' },
    { id: 'face', name: 'Face Matching', nativeName: 'चेहरा मिलान', status: 'pending' },
    { id: 'verification', name: 'Final Verification', nativeName: 'अंतिम सत्यापन', status: 'pending' }
  ]);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  const languages: Language[] = [
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
    { code: 'en', name: 'English', nativeName: 'अंग्रेजी', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' }
  ];

  const documentTypes: DocumentType[] = [
    { id: 'aadhaar', name: 'Aadhaar Card', nativeName: 'आधार कार्ड', icon: 'CreditCard', color: 'primary' },
    { id: 'pan', name: 'PAN Card', nativeName: 'पैन कार्ड', icon: 'FileText', color: 'secondary' },
    { id: 'voter', name: 'Voter ID', nativeName: 'मतदाता पहचान पत्र', icon: 'Vote', color: 'accent' },
    { id: 'license', name: 'Driving License', nativeName: 'ड्राइविंग लाइसेंस', icon: 'Car', color: 'warning' }
  ];

  const steps = [
    { id: 'language', name: 'Language Selection', nativeName: 'भाषा चुनें', progress: 0 },
    { id: 'document', name: 'Document Selection', nativeName: 'दस्तावेज़ चुनें', progress: 25 },
    { id: 'capture', name: 'Document Capture', nativeName: 'दस्तावेज़ फोटो', progress: 50 },
    { id: 'preview', name: 'Document Preview', nativeName: 'फोटो जांच', progress: 60 },
    { id: 'face', name: 'Face Verification', nativeName: 'चेहरे की पहचान', progress: 75 },
    { id: 'processing', name: 'Processing', nativeName: 'प्रक्रिया', progress: 90 },
    { id: 'success', name: 'Verification Complete', nativeName: 'सत्यापन पूर्ण', progress: 100 }
  ];

  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep, steps.length]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);

  const goToStep = useCallback((stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < steps.length) {
      setCurrentStep(stepIndex);
    }
  }, [steps.length]);

  const updateProcessingStep = useCallback((stepId: string, status: ProcessingStep['status']) => {
    setProcessingSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, status } : step
    ));
  }, []);

  const completeVerification = useCallback(() => {
    const result: VerificationResult = {
      id: `SG${Date.now()}`,
      name: 'राम कुमार • Ram Kumar',
      documentType: selectedDocument?.nativeName || '',
      timestamp: new Date().toISOString(),
      status: 'verified',
      referenceNumber: `SG${Date.now().toString().slice(-8)}`
    };
    setVerificationResult(result);
  }, [selectedDocument]);

  return {
    currentStep,
    selectedLanguage,
    selectedDocument,
    capturedImage,
    faceImage,
    processingSteps,
    verificationResult,
    isOffline,
    languages,
    documentTypes,
    steps,
    setSelectedLanguage,
    setSelectedDocument,
    setCapturedImage,
    setFaceImage,
    setIsOffline,
    nextStep,
    prevStep,
    goToStep,
    updateProcessingStep,
    completeVerification
  };
};
