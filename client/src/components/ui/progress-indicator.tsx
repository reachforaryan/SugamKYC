import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VoiceButton } from '@/components/ui/voice-button';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  progress: number;
  stepText: string;
  onBack: () => void;
  voiceSection: string;
  showBack?: boolean;
}

export const ProgressIndicator = ({
  currentStep,
  totalSteps,
  progress,
  stepText,
  onBack,
  voiceSection,
  showBack = true
}: ProgressIndicatorProps) => {
  return (
    <div className="flex items-center justify-between mb-6">
      {showBack ? (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          className="p-2 hover:bg-muted rounded-full"
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      ) : (
        <div className="w-9" />
      )}
      
      <div className="flex-1 mx-4">
        <div className="bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-center text-sm text-muted-foreground mt-1">
          {stepText}
        </div>
      </div>
      
      <VoiceButton 
        section={voiceSection}
        text=""
        size="md"
        variant="default"
        className="rounded-full"
      />
    </div>
  );
};
