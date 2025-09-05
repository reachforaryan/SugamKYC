import { Check, Copy, Download, Share, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { VerificationResult } from '@/types/kyc';
import { useToast } from '@/hooks/use-toast';

interface SuccessProps {
  verificationResult: VerificationResult | null;
  onDownloadCertificate: () => void;
  onShareVerification: () => void;
  onStartNewKYC: () => void;
}

export const Success = ({ 
  verificationResult, 
  onDownloadCertificate, 
  onShareVerification, 
  onStartNewKYC 
}: SuccessProps) => {
  const { toast } = useToast();

  const copyReference = async () => {
    if (verificationResult?.referenceNumber) {
      try {
        await navigator.clipboard.writeText(verificationResult.referenceNumber);
        toast({
          title: "कॉपी हो गया • Copied",
          description: "Reference number copied to clipboard",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Could not copy reference number",
          variant: "destructive",
        });
      }
    }
  };

  if (!verificationResult) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 space-y-8">
      {/* Success animation */}
      <div className="text-center space-y-8 pt-8">
        <div className="relative mx-auto w-32 h-32">
          <div className="absolute inset-0 bg-success rounded-full flex items-center justify-center">
            <Check className="w-16 h-16 text-success-foreground" />
          </div>
          <div className="absolute inset-0 border-4 border-success/30 rounded-full animate-ping"></div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-success" data-testid="text-success-title">
            सफल!
          </h2>
          <h3 className="text-xl font-semibold">KYC सत्यापन पूरा</h3>
          <p className="text-muted-foreground">KYC Verification Complete</p>
        </div>
      </div>

      {/* Verification details */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="text-center">
            <h3 className="font-semibold text-lg">सत्यापन विवरण • Verification Details</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">नाम • Name:</span>
              <span className="font-semibold" data-testid="text-verified-name">
                {verificationResult.name}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">दस्तावेज़ • Document:</span>
              <span className="font-semibold" data-testid="text-verified-document">
                {verificationResult.documentType}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">समय • Time:</span>
              <span className="font-semibold" data-testid="text-verification-time">
                अभी • Just now
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">स्थिति • Status:</span>
              <span className="font-semibold text-success flex items-center gap-2" data-testid="text-verification-status">
                <Check className="w-4 h-4" />
                सत्यापित • Verified
              </span>
            </div>
          </div>
          
          <Card className="bg-success/10 border-success/20 mt-4">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <div>
                  <div className="font-semibold text-success">पहचान सुरक्षित</div>
                  <div className="text-sm text-muted-foreground">Identity Secured</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Reference number */}
      <Card className="bg-muted">
        <CardContent className="p-4">
          <div className="text-center space-y-2">
            <div className="text-sm text-muted-foreground">संदर्भ संख्या • Reference Number</div>
            <div className="font-mono font-bold text-lg" data-testid="text-reference-number">
              {verificationResult.referenceNumber}
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={copyReference}
              className="text-primary hover:text-primary/80"
              data-testid="button-copy-reference"
            >
              <Copy className="w-4 h-4 mr-1" />
              कॉपी करें • Copy
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="space-y-3">
        <Button 
          onClick={onDownloadCertificate}
          className="w-full bg-primary text-primary-foreground py-4 px-6 text-lg font-semibold hover:bg-primary/90 transition-all"
          data-testid="button-download-certificate"
        >
          <Download className="w-5 h-5 mr-3" />
          प्रमाणपत्र डाउनलोड • Download Certificate
        </Button>
        
        <Button 
          onClick={onShareVerification}
          className="w-full bg-secondary text-secondary-foreground py-3 px-6 font-semibold hover:bg-secondary/90 transition-all"
          data-testid="button-share-verification"
        >
          <Share className="w-5 h-5 mr-3" />
          साझा करें • Share Verification
        </Button>
        
        <Button 
          onClick={onStartNewKYC}
          variant="outline"
          className="w-full py-3 px-6 font-semibold hover:bg-muted/80 transition-all"
          data-testid="button-start-new-kyc"
        >
          <Plus className="w-5 h-5 mr-3" />
          नया KYC शुरू करें • Start New KYC
        </Button>
      </div>
    </div>
  );
};
