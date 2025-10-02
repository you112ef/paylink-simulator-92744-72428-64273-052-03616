import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  initialSeconds?: number;
  onExpire?: () => void;
}

export const CountdownTimer = ({ initialSeconds = 300, onExpire }: CountdownTimerProps) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onExpire?.();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onExpire]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const isExpiring = seconds <= 60;

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 ${
      isExpiring 
        ? 'bg-destructive/10 border-destructive/30 text-destructive animate-pulse' 
        : 'bg-muted/50 border-border text-muted-foreground'
    }`}>
      <Clock className={`h-4 w-4 ${isExpiring ? 'animate-pulse-glow' : ''}`} />
      <div className="flex items-center gap-1">
        <span className="font-mono text-lg font-bold">
          {String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}
        </span>
        <span className="text-xs">{isExpiring ? 'ينتهي قريباً!' : 'الوقت المتبقي'}</span>
      </div>
    </div>
  );
};
