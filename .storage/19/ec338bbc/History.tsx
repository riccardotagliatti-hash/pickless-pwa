import { useAuth } from '@/contexts/AuthContext';
import { getUserHistory, getAllNudges } from '@/lib/localStorage';
import { Card } from '@/components/ui/card';
import { format, parseISO } from 'date-fns';
import { CheckCircle2, Clock, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';

export default function History() {
  const { user } = useAuth();
  const [expandedDate, setExpandedDate] = useState<string | null>(null);
  
  if (!user) return null;

  const history = getUserHistory(user.id);
  const allNudges = getAllNudges();
  
  // Group by date
  const groupedHistory = history.reduce((acc, entry) => {
    if (!acc[entry.date]) {
      acc[entry.date] = [];
    }
    acc[entry.date].push(entry);
    return acc;
  }, {} as Record<string, typeof history>);

  const dates = Object.keys(groupedHistory).sort((a, b) => b.localeCompare(a));

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'do_now':
        return <CheckCircle2 className="w-5 h-5" style={{ color: '#88E788' }} />;
      case 'snooze':
        return <Clock className="w-5 h-5" style={{ color: '#FFA4E5' }} />;
      case 'no_today':
        return <X className="w-5 h-5" style={{ color: '#678DC6' }} />;
      default:
        return null;
    }
  };

  const getActionText = (action: string) => {
    switch (action) {
      case 'do_now':
        return 'Completed';
      case 'snooze':
        return 'Snoozed';
      case 'no_today':
        return 'Skipped';
      default:
        return action;
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] pb-20">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
          Your History
        </h1>

        {dates.length === 0 ? (
          <Card className="p-8 text-center bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <p style={{ color: '#36454F' }}>No history yet. Start following nudges to see your progress!</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {dates.map(date => {
              const entries = groupedHistory[date];
              const completedCount = entries.filter(e => e.action === 'do_now').length;
              const avgEnergyBefore = entries.filter(e => e.energyBefore).reduce((sum, e) => sum + (e.energyBefore || 0), 0) / entries.filter(e => e.energyBefore).length || 0;
              const avgEnergyAfter = entries.filter(e => e.energyAfter).reduce((sum, e) => sum + (e.energyAfter || 0), 0) / entries.filter(e => e.energyAfter).length || 0;
              const isExpanded = expandedDate === date;

              return (
                <Card key={date} className="bg-white shadow-sm" style={{ borderRadius: '16px' }}>
                  <button
                    onClick={() => setExpandedDate(isExpanded ? null : date)}
                    className="w-full p-6 text-left flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-lg mb-1" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
                        {format(parseISO(date), 'EEEE, MMMM d, yyyy')}
                      </div>
                      <div className="text-sm" style={{ color: '#36454F', opacity: 0.8 }}>
                        {completedCount} nudges completed • {entries.length} total interactions
                      </div>
                    </div>
                    {isExpanded ? <ChevronUp /> : <ChevronDown />}
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 space-y-3">
                      {entries.map(entry => {
                        const nudge = allNudges.find(n => n.id === entry.nudgeId);
                        return (
                          <div key={entry.id} className="p-4 rounded-lg" style={{ backgroundColor: '#F2F2F2' }}>
                            <div className="flex items-start gap-3 mb-2">
                              {getActionIcon(entry.action)}
                              <div className="flex-1">
                                <div className="font-semibold mb-1" style={{ color: '#36454F' }}>
                                  {nudge?.title || 'Unknown nudge'}
                                </div>
                                <div className="text-sm mb-2" style={{ color: '#36454F', opacity: 0.8 }}>
                                  {getActionText(entry.action)} • {format(parseISO(entry.datetime), 'h:mm a')}
                                </div>
                                {entry.note && (
                                  <div className="text-sm italic p-2 rounded" style={{ backgroundColor: 'white', color: '#36454F' }}>
                                    "{entry.note}"
                                  </div>
                                )}
                              </div>
                            </div>
                            {entry.energyBefore && (
                              <div className="text-sm mt-2" style={{ color: '#36454F' }}>
                                Energy: {entry.energyBefore}/10
                                {entry.energyAfter && ` → ${entry.energyAfter}/10`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}