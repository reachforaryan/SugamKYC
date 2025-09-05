import { useEffect } from 'react';
import { useKYCFlow } from '@/hooks/use-kyc-flow';
import { OfflineIndicator } from '@/components/ui/offline-indicator';
import { LanguageSelection } from '@/components/screens/language-selection';
import { DocumentSelection } from '@/components/screens/document-selection';
import { DocumentCapture } from '@/components/screens/document-capture';
import { DocumentPreview } from '@/components/screens/document-preview';
import { FaceVerification } from '@/components/screens/face-verification';
import { Processing } from '@/components/screens/processing';
import { Success } from '@/components/screens/success';
import { useToast } from '@/hooks/use-toast';

export default function KYCFlow() {
  const {
    currentStep,
    selectedLanguage,
    selectedDocument,
    capturedImage,
    processingSteps,
    verificationResult,
    isOffline,
    languages,
    documentTypes,
    steps,
    setSelectedLanguage,
    setSelectedDocument,
    setCapturedImage,
    setIsOffline,
    nextStep,
    prevStep,
    goToStep,
    updateProcessingStep,
    completeVerification
  } = useKYCFlow();

  const { toast } = useToast();

  // Monitor network status
  useEffect(() => {
    const updateNetworkStatus = () => {
      setIsOffline(!navigator.onLine);
    };

    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    
    return () => {
      window.removeEventListener('online', updateNetworkStatus);
      window.removeEventListener('offline', updateNetworkStatus);
    };
  }, [setIsOffline]);

  const handleLanguageSelect = (language: any) => {
    setSelectedLanguage(language);
    nextStep();
  };

  const handleDocumentSelect = (document: any) => {
    setSelectedDocument(document);
    nextStep();
  };

  const handleDocumentCapture = (imageData: string) => {
    setCapturedImage(imageData);
    nextStep();
  };

  const handleDocumentConfirm = () => {
    nextStep();
  };

  const handleDocumentRetake = () => {
    prevStep();
  };

  const handleFaceVerificationComplete = () => {
    nextStep();
  };

  const handleProcessingComplete = () => {
    completeVerification();
    nextStep();
  };

  const handleConnectDigiLocker = () => {
    toast({
      title: "DigiLocker",
      description: "DigiLocker integration will be implemented in the production version",
    });
  };

  const handleDownloadCertificate = () => {
    toast({
      title: "Download",
      description: "Certificate download will be implemented in the production version",
    });
  };

  const handleShareVerification = () => {
    if (navigator.share) {
      navigator.share({
        title: 'KYC Verification Complete',
        text: 'My KYC verification has been completed successfully.',
        url: window.location.href
      });
    } else {
      toast({
        title: "Share",
        description: "Sharing functionality will be implemented in the production version",
      });
    }
  };

  const handleStartNewKYC = () => {
    goToStep(0);
  };

  const renderCurrentScreen = () => {
    switch (currentStep) {
      case 0:
        return (
          <LanguageSelection
            languages={languages}
            onSelectLanguage={handleLanguageSelect}
          />
        );
      case 1:
        return (
          <DocumentSelection
            documentTypes={documentTypes}
            onSelectDocument={handleDocumentSelect}
            onBack={prevStep}
            onConnectDigiLocker={handleConnectDigiLocker}
          />
        );
      case 2:
        return (
          <DocumentCapture
            selectedDocument={selectedDocument}
            onCapture={handleDocumentCapture}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <DocumentPreview
            capturedImage={capturedImage}
            onConfirm={handleDocumentConfirm}
            onRetake={handleDocumentRetake}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <FaceVerification
            onComplete={handleFaceVerificationComplete}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <Processing
            processingSteps={processingSteps}
            onUpdateStep={updateProcessingStep}
            onComplete={handleProcessingComplete}
          />
        );
      case 6:
        return (
          <Success
            verificationResult={verificationResult}
            onDownloadCertificate={handleDownloadCertificate}
            onShareVerification={handleShareVerification}
            onStartNewKYC={handleStartNewKYC}
          />
        );
      default:
        return (
          <LanguageSelection
            languages={languages}
            onSelectLanguage={handleLanguageSelect}
          />
        );
    }
  };

  return (
    <div className="max-w-md mx-auto bg-card shadow-xl min-h-screen relative overflow-hidden">
      <OfflineIndicator isOffline={isOffline} />
      <div className="slide-in">
        {renderCurrentScreen()}
      </div>
    </div>
  );
}
