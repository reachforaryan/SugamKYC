import { CreditCard, FileText, Vote, Car, CloudDownload, Link } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { Button } from '@/components/ui/button';
import { DocumentType } from '@/types/kyc';

interface DocumentSelectionProps {
  documentTypes: DocumentType[];
  onSelectDocument: (document: DocumentType) => void;
  onBack: () => void;
  onConnectDigiLocker: () => void;
}

const iconMap = {
  CreditCard,
  FileText,
  Vote,
  Car
};

export const DocumentSelection = ({ 
  documentTypes, 
  onSelectDocument, 
  onBack,
  onConnectDigiLocker 
}: DocumentSelectionProps) => {
  return (
    <div className="p-6 space-y-6">
      <ProgressIndicator
        currentStep={1}
        totalSteps={4}
        progress={25}
        stepText="चरण 1 का 4 • Step 1 of 4"
        onBack={onBack}
        voiceSection="document-selection"
      />

      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-bold" data-testid="text-document-selection-title">
          दस्तावेज़ प्रकार चुनें
        </h2>
        <p className="text-muted-foreground">Choose Document Type</p>
      </div>

      {/* Document options */}
      <div className="grid grid-cols-2 gap-4">
        {documentTypes.map((doc) => {
          const IconComponent = iconMap[doc.icon as keyof typeof iconMap];
          const colorClasses = {
            primary: 'bg-primary/10 text-primary',
            secondary: 'bg-secondary/10 text-secondary',
            accent: 'bg-accent/10 text-accent',
            warning: 'bg-warning/10 text-warning'
          };

          return (
            <Button
              key={doc.id}
              variant="outline"
              onClick={() => onSelectDocument(doc)}
              className="h-auto p-4 flex-col space-y-3 hover:border-primary hover:bg-muted transition-all"
              data-testid={`button-document-${doc.id}`}
            >
              <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${colorClasses[doc.color as keyof typeof colorClasses]}`}>
                <IconComponent className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="font-semibold">{doc.nativeName}</div>
                <div className="text-sm text-muted-foreground">{doc.name}</div>
              </div>
            </Button>
          );
        })}
      </div>

      {/* DigiLocker option */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 text-center space-y-4">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
          <CloudDownload className="w-8 h-8 text-white" />
        </div>
        <div className="text-white">
          <h3 className="font-semibold text-lg">DigiLocker से जोड़ें</h3>
          <p className="text-sm opacity-90">Connect with DigiLocker</p>
          <p className="text-xs opacity-75 mt-2">तुरंत सत्यापन • Instant Verification</p>
        </div>
        <Button 
          onClick={onConnectDigiLocker}
          className="bg-white text-primary hover:bg-gray-100 transition-all"
          data-testid="button-digilocker-connect"
        >
          <Link className="w-4 h-4 mr-2" />
          जोड़ें • Connect
        </Button>
      </div>
    </div>
  );
};
