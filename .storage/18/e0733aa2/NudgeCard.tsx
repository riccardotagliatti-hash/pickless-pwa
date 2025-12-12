import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, X } from 'lucide-react';
import type { Nudge } from '@/lib/localStorage';

interface NudgeCardProps {
  nudge: Nudge;
  weather: string;
  timeOfDay: string;
  onAction: (action: 'do_now' | 'snooze' | 'no_today') => void;
}

const weatherIcons: Record<string, string> = {
  sunny: '☀️',
  rainy: '🌧️',
  cloudy: '☁️',
  snow: '❄️',
  unknown: '🌤️'
};

export default function NudgeCard({ nudge, weather, timeOfDay, onAction }: NudgeCardProps) {
  return (
    <Card className="p-6 bg-white shadow-md" style={{ borderRadius: '16px' }}>
      <div className="mb-4 flex items-center gap-2 text-sm" style={{ color: '#36454F', opacity: 0.8 }}>
        <span>{weatherIcons[weather] || '🌤️'}</span>
        <span>{weather}</span>
        <span>•</span>
        <span>{timeOfDay}</span>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
        {nudge.title}
      </h2>

      <p className="text-lg md:text-xl mb-6" style={{ color: '#36454F', lineHeight: '1.6' }}>
        {nudge.fullText}
      </p>

      <div className="text-sm mb-6 p-3 rounded-lg" style={{ backgroundColor: '#F2F2F2', color: '#36454F' }}>
        <strong>Why this helps:</strong> {nudge.effectDescription}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Button
          onClick={() => onAction('do_now')}
          className="w-full flex items-center justify-center gap-2"
          style={{ 
            backgroundColor: '#88E788', 
            color: '#36454F',
            minHeight: '44px',
            borderRadius: '8px'
          }}
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Do Now</span>
        </Button>

        <Button
          onClick={() => onAction('snooze')}
          variant="outline"
          className="w-full flex items-center justify-center gap-2"
          style={{ 
            borderColor: '#FFA4E5',
            backgroundColor: '#FFA4E5',
            color: '#36454F',
            minHeight: '44px',
            borderRadius: '8px'
          }}
        >
          <Clock className="w-5 h-5" />
          <span>Snooze 2h</span>
        </Button>

        <Button
          onClick={() => onAction('no_today')}
          variant="outline"
          className="w-full flex items-center justify-center gap-2"
          style={{ 
            borderColor: '#678DC6',
            color: '#36454F',
            minHeight: '44px',
            borderRadius: '8px',
            backgroundColor: 'transparent'
          }}
        >
          <X className="w-5 h-5" />
          <span>Not Today</span>
        </Button>
      </div>
    </Card>
  );
}