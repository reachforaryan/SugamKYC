import { WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OfflineIndicatorProps {
  isOffline: boolean;
}

export const OfflineIndicator = ({ isOffline }: OfflineIndicatorProps) => {
  return (
    <div 
      className={cn(
        'fixed top-4 left-1/2 transform -translate-x-1/2 bg-warning text-warning-foreground px-4 py-2 rounded-full shadow-lg z-50 transition-all duration-300',
        isOffline ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      )}
      data-testid="offline-indicator"
    >
      <div className="flex items-center gap-2">
        <WifiOff className="w-4 h-4" />
        <span className="text-sm font-semibold">ऑफलाइन मोड • Offline Mode</span>
      </div>
    </div>
  );
};
