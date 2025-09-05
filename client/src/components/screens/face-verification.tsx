import { useEffect, useState } from 'react';
import { UserCheck } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { Card, CardContent } from '@/components/ui/card';

interface FaceVerificationProps {
  onComplete: () => void;
  onBack: () => void;
}

export const FaceVerification = ({ onComplete, onBack }: FaceVerificationProps) => {
  const [currentChallenge, setCurrentChallenge] = useState('left');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Simulate face verification completion after 5 seconds
    const timer = setTimeout(() => {
      setIsCompleted(true);
      setTimeout(() => {
        onComplete();
      }, 1000);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const challenges = {
    left: { emoji: '👈', text: 'अपना सिर बाईं ओर घुमाएं', subtext: 'Turn your head to the left' },
    right: { emoji: '👉', text: 'अपना सिर दाईं ओर घुमाएं', subtext: 'Turn your head to the right' },
    nod: { emoji: '👇', text: 'सिर हिलाएं', subtext: 'Nod your head' },
    completed: { emoji: '✅', text: 'पूर्ण!', subtext: 'Completed!' }
  };

  const currentInstruction = isCompleted ? challenges.completed : challenges[currentChallenge as keyof typeof challenges];

  return (
    <div className="p-6 space-y-6">
      <ProgressIndicator
        currentStep={3}
        totalSteps={4}
        progress={75}
        stepText="चरण 3 का 4 • Step 3 of 4"
        onBack={onBack}
        voiceSection="face-verification"
      />

      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-bold" data-testid="text-face-verification-title">
          चेहरे की पहचान
        </h2>
        <p className="text-muted-foreground">Face Verification</p>
      </div>

      {/* Face capture area */}
      <div className="relative bg-black rounded-lg overflow-hidden mx-4" style={{ aspectRatio: '3/4' }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600" 
            alt="Face verification preview" 
            className="w-full h-full object-cover"
            data-testid="img-face-preview"
          />
        </div>
        
        {/* Face detection overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="border-4 border-white rounded-full w-64 h-64 flex items-center justify-center">
            <div className="border-2 border-dashed border-white/50 rounded-full w-56 h-56"></div>
          </div>
        </div>

        {/* Liveness detection indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full pulse-soft"></div>
            <span className="text-sm">सिर हिलाएं • Move Your Head</span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <Card className="bg-muted">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-primary" />
            <span className="font-semibold">निर्देश • Instructions:</span>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground ml-6">
            <li>• कैमरे को सीधे देखें • Look directly at camera</li>
            <li>• चेहरा साफ दिखे • Keep face clearly visible</li>
            <li>• धीरे-धीरे सिर हिलाएं • Move head slowly as instructed</li>
          </ul>
        </CardContent>
      </Card>

      {/* Liveness challenges */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="text-center">
            <h3 className="font-semibold text-lg">जीवंतता जांच • Liveness Check</h3>
            <p className="text-muted-foreground text-sm">निर्देशों का पालन करें • Follow the instructions</p>
          </div>
          
          <Card className={`${isCompleted ? 'bg-success/10 border-success/20' : 'bg-accent/10 border-accent/20'}`}>
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-2" data-testid="text-challenge-emoji">
                {currentInstruction.emoji}
              </div>
              <div className={`font-semibold ${isCompleted ? 'text-success' : 'text-accent'}`} data-testid="text-challenge-instruction">
                {currentInstruction.text}
              </div>
              <div className="text-sm text-muted-foreground">
                {currentInstruction.subtext}
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Auto-capture indicator */}
      <div className="text-center">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${isCompleted ? 'bg-success text-success-foreground' : 'bg-accent text-accent-foreground'}`}>
          <div className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-success-foreground' : 'bg-accent-foreground pulse-soft'}`}></div>
          <span className="text-sm font-semibold">
            {isCompleted ? 'पूर्ण • Complete' : 'स्वतः कैप्चर • Auto Capture'}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          कोई बटन दबाने की जरूरत नहीं • No need to press any button
        </p>
      </div>
    </div>
  );
};
