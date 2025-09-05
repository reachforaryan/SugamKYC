import { useEffect } from 'react';
import { ShieldCheck, Check, Loader2 } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { Card, CardContent } from '@/components/ui/card';
import { ProcessingStep } from '@/types/kyc';

interface ProcessingProps {
  processingSteps: ProcessingStep[];
  onUpdateStep: (stepId: string, status: ProcessingStep['status']) => void;
  onComplete: () => void;
}

export const Processing = ({ processingSteps, onUpdateStep, onComplete }: ProcessingProps) => {
  useEffect(() => {
    // Simulate processing steps
    const processSteps = async () => {
      // Document check
      onUpdateStep('document', 'processing');
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUpdateStep('document', 'completed');
      
      // Face matching
      onUpdateStep('face', 'processing');
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUpdateStep('face', 'completed');
      
      // Final verification
      onUpdateStep('verification', 'processing');
      await new Promise(resolve => setTimeout(resolve, 1500));
      onUpdateStep('verification', 'completed');
      
      // Complete
      setTimeout(() => {
        onComplete();
      }, 500);
    };

    processSteps();
  }, [onUpdateStep, onComplete]);

  const getStatusIcon = (status: ProcessingStep['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="w-4 h-4" />;
      case 'processing':
        return <Loader2 className="w-4 h-4 animate-spin" />;
      default:
        return <div className="w-4 h-4" />;
    }
  };

  const getStatusIndicator = (status: ProcessingStep['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="w-5 h-5 text-success" />;
      case 'processing':
        return <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />;
      default:
        return <div className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-6 space-y-8">
      <ProgressIndicator
        currentStep={4}
        totalSteps={4}
        progress={90}
        stepText="चरण 4 का 4 • Step 4 of 4"
        onBack={() => {}}
        voiceSection="processing"
        showBack={false}
      />

      {/* Processing animation */}
      <div className="text-center space-y-8 pt-8">
        <div className="relative mx-auto w-32 h-32">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
          <div className="absolute inset-4 bg-primary rounded-full flex items-center justify-center">
            <ShieldCheck className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold" data-testid="text-processing-title">
            सत्यापन हो रहा है
          </h2>
          <p className="text-muted-foreground">Verification in Progress</p>
        </div>
      </div>

      {/* Processing steps */}
      <div className="space-y-4">
        {processingSteps.map((step) => (
          <Card key={step.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.status === 'completed' ? 'bg-success text-success-foreground' : 
                  step.status === 'processing' ? 'bg-primary text-primary-foreground pulse-soft' : 
                  'bg-muted text-muted-foreground'
                }`}>
                  {getStatusIcon(step.status)}
                </div>
                <div className="flex-1">
                  <div className="font-semibold" data-testid={`text-step-${step.id}`}>
                    {step.nativeName} • {step.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {step.status === 'completed' ? 'पूर्ण • Completed' :
                     step.status === 'processing' ? 'प्रगति में • In Progress' :
                     'प्रतीक्षा • Waiting'}
                  </div>
                </div>
                {getStatusIndicator(step.status)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Wait message */}
      <Card className="bg-muted">
        <CardContent className="p-4 text-center">
          <div className="w-5 h-5 text-muted-foreground mb-2 mx-auto">⏰</div>
          <p className="text-sm text-muted-foreground">
            कृपया प्रतीक्षा करें, यह कुछ सेकंड में पूरा हो जाएगा<br />
            Please wait, this will complete in a few seconds
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
