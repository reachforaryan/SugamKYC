import { Check, CheckCircle, Eye, Sun, Maximize, Redo } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface DocumentPreviewProps {
  capturedImage: string | null;
  onConfirm: () => void;
  onRetake: () => void;
  onBack: () => void;
}

export const DocumentPreview = ({ capturedImage, onConfirm, onRetake, onBack }: DocumentPreviewProps) => {
  return (
    <div className="p-6 space-y-6">
      <ProgressIndicator
        currentStep={2}
        totalSteps={4}
        progress={60}
        stepText="चरण 2 का 4 • Step 2 of 4"
        onBack={onBack}
        voiceSection="document-preview"
      />

      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-bold" data-testid="text-preview-title">
          फोटो की जांच करें
        </h2>
        <p className="text-muted-foreground">Review Photo</p>
      </div>

      {/* Document preview */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Captured document preview" 
              className="w-full rounded-lg shadow-md"
              data-testid="img-document-preview"
            />
            
            {/* Auto-crop indicator */}
            <div className="absolute top-2 right-2 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
              <Check className="w-4 h-4" />
              स्वतः काटा गया • Auto-cropped
            </div>
          </div>

          {/* Document info extraction simulation */}
          <Card className="bg-muted">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span className="font-semibold">जानकारी मिल गई • Information Detected</span>
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">नाम • Name:</span>
                  <span className="font-semibold" data-testid="text-detected-name">
                    राम कुमार • Ram Kumar
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">आधार संख्या • Aadhaar Number:</span>
                  <span className="font-semibold font-mono" data-testid="text-detected-number">
                    XXXX XXXX 1234
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Quality indicators */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-3 text-center">
            <Eye className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="text-xs font-semibold text-success">स्पष्टता • Clarity</div>
            <div className="text-xs text-success">उत्कृष्ट • Excellent</div>
          </CardContent>
        </Card>
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-3 text-center">
            <Sun className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="text-xs font-semibold text-success">रोशनी • Lighting</div>
            <div className="text-xs text-success">अच्छी • Good</div>
          </CardContent>
        </Card>
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-3 text-center">
            <Maximize className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="text-xs font-semibold text-success">आकार • Size</div>
            <div className="text-xs text-success">सही • Correct</div>
          </CardContent>
        </Card>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <Button 
          onClick={onConfirm}
          className="w-full bg-primary text-primary-foreground py-4 px-6 text-lg font-semibold hover:bg-primary/90 transition-all"
          data-testid="button-confirm-document"
        >
          <Check className="w-5 h-5 mr-3" />
          यह सही है • This is Correct
        </Button>
        
        <Button 
          onClick={onRetake}
          variant="outline"
          className="w-full py-3 px-6 font-semibold hover:bg-muted/80 transition-all"
          data-testid="button-retake-photo"
        >
          <Redo className="w-5 h-5 mr-3" />
          दोबारा फोटो लें • Retake Photo
        </Button>
      </div>
    </div>
  );
};
