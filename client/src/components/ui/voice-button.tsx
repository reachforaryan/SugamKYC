import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceButtonProps {
  section: string;
  text: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline';
  className?: string;
}

export const VoiceButton = ({ 
  section, 
  text, 
  size = 'md', 
  variant = 'default',
  className 
}: VoiceButtonProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playVoiceInstruction = () => {
    setIsPlaying(true);
    // Simulate voice playback
    console.log(`Playing voice instruction for: ${section}`);
    
    setTimeout(() => {
      setIsPlaying(false);
    }, 3000);
  };

  const sizeClasses = {
    sm: 'p-2',
    md: 'p-3',
    lg: 'py-4 px-6'
  };

  return (
    <Button
      onClick={playVoiceInstruction}
      variant={variant === 'outline' ? 'outline' : undefined}
      className={cn(
        'voice-btn bg-accent text-accent-foreground hover:bg-accent/90 transition-all',
        sizeClasses[size],
        isPlaying && 'playing',
        className
      )}
      data-testid={`voice-button-${section}`}
    >
      <Volume2 className={cn(
        'text-xl',
        size === 'sm' && 'w-4 h-4',
        size === 'md' && 'w-5 h-5',
        size === 'lg' && 'w-6 h-6 mr-3'
      )} />
      {size === 'lg' && <span className="font-semibold text-lg">{text}</span>}
    </Button>
  );
};
