import { useState } from 'react';
import { Camera, Zap, RotateCcw, Lightbulb } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DocumentType } from '@/types/kyc';

interface DocumentCaptureProps {
  selectedDocument: DocumentType | null;
  onCapture: (imageData: string) => void;
  onBack: () => void;
}

export const DocumentCapture = ({ selectedDocument, onCapture, onBack }: DocumentCaptureProps) => {
  const [flashEnabled, setFlashEnabled] = useState(false);

  const handleCapture = () => {
    // Simulate document capture
    const simulatedImageData = `data:image/jpeg;base64,captured_${Date.now()}`;
    setTimeout(() => {
      onCapture(simulatedImageData);
    }, 800);
  };

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled);
  };

  return (
    <div className="p-6 space-y-6">
      <ProgressIndicator
        currentStep={2}
        totalSteps={4}
        progress={50}
        stepText="चरण 2 का 4 • Step 2 of 4"
        onBack={onBack}
        voiceSection="document-capture"
      />

      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-bold" data-testid="text-capture-title">
          दस्तावेज़ की फोटो लें
        </h2>
        <p className="text-muted-foreground">Take Document Photo</p>
        <div className="bg-muted rounded-lg p-3">
          <div className="flex items-center gap-2 justify-center">
            {selectedDocument && (
              <>
                <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
                  <span className="text-xs text-primary-foreground">📄</span>
                </div>
                <span className="font-semibold" data-testid="text-selected-document">
                  {selectedDocument.nativeName} • {selectedDocument.name}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Camera simulation area */}
      <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
            alt="Document capture preview" 
            className="w-full h-full object-cover"
            data-testid="img-camera-preview"
          />
        </div>
        
        {/* Document frame overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="border-2 border-white border-dashed rounded-lg" style={{ width: '85%', height: '70%' }}>
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-black">यहाँ रखें • Place Here</span>
            </div>
          </div>
        </div>

        {/* Corner guides */}
        <div className="absolute top-4 left-4 w-6 h-6 border-l-4 border-t-4 border-white"></div>
        <div className="absolute top-4 right-4 w-6 h-6 border-r-4 border-t-4 border-white"></div>
        <div className="absolute bottom-4 left-4 w-6 h-6 border-l-4 border-b-4 border-white"></div>
        <div className="absolute bottom-4 right-4 w-6 h-6 border-r-4 border-b-4 border-white"></div>
      </div>

      {/* Instructions */}
      <Card className="bg-muted">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-5 h-5 text-accent" />
            <span className="font-semibold">फोटो खींचने के लिए टिप्स • Photo Tips:</span>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground ml-6">
            <li>• अच्छी रोशनी में रखें • Use good lighting</li>
            <li>• सभी कोने दिखें • Show all corners</li>
            <li>• साफ़ और स्पष्ट हो • Keep it clear and sharp</li>
          </ul>
        </CardContent>
      </Card>

      {/* Camera controls */}
      <div className="flex items-center justify-center gap-6 pt-4">
        <Button
          variant="outline"
          size="lg"
          onClick={toggleFlash}
          className={`p-4 rounded-full ${flashEnabled ? 'text-accent' : 'text-muted-foreground'}`}
          data-testid="button-toggle-flash"
        >
          <Zap className="w-6 h-6" />
        </Button>
        
        <Button
          onClick={handleCapture}
          size="lg"
          className="w-20 h-20 bg-primary text-primary-foreground rounded-full hover:shadow-xl transition-all transform hover:scale-105"
          data-testid="button-capture-document"
        >
          <Camera className="w-8 h-8" />
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          className="p-4 rounded-full text-muted-foreground"
          data-testid="button-switch-camera"
        >
          <RotateCcw className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};
