import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import NudgeCard from '@/components/dashboard/NudgeCard';
import { getNudgesForContext, getTimeOfDay, getMockWeather, getMockGeolocation, type TriggerContext } from '@/lib/triggerEngine';
import { addHistory, type Nudge } from '@/lib/localStorage';
import { checkAndUnlockTrophies } from '@/lib/trophyEngine';
import { format } from 'date-fns';
import { toast } from 'sonner';
import BottomNav from '@/components/BottomNav';

export default function Dashboard() {
  const { user } = useAuth();
  const [currentEnergy, setCurrentEnergy] = useState([5]);
  const [note, setNote] = useState('');
  const [nudges, setNudges] = useState<Nudge[]>([]);
  const [weather, setWeather] = useState({ weatherRaw: 'clear sky', weatherSimple: 'sunny' as const });
  const [location, setLocation] = useState({ latitude: 0, longitude: 0 });
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    if (user) {
      loadNudges();
      loadWeather();
    }
  }, [user]);

  const loadWeather = () => {
    const mockWeather = getMockWeather();
    const mockLocation = getMockGeolocation();
    setWeather(mockWeather);
    setLocation(mockLocation);
  };

  const loadNudges = () => {
    if (!user) return;

    const context: TriggerContext = {
      timeOfDay: getTimeOfDay(),
      weather: weather.weatherSimple,
      sleepHours: null,
      energyLevel: currentEnergy[0],
      userId: user.id
    };

    const contextNudges = getNudgesForContext(context);
    setNudges(contextNudges);
  };

  const handleNudgeAction = (nudge: Nudge, action: 'do_now' | 'snooze' | 'no_today') => {
    if (!user) return;

    const now = new Date();
    addHistory({
      userId: user.id,
      datetime: now.toISOString(),
      date: format(now, 'yyyy-MM-dd'),
      sleepHours: null,
      energyBefore: currentEnergy[0],
      energyAfter: null,
      triggerCode: nudge.triggerCode,
      weatherRaw: weather.weatherRaw,
      weatherSimple: weather.weatherSimple,
      latitude: location.latitude,
      longitude: location.longitude,
      nudgeId: nudge.id,
      action,
      feedbackText: null,
      note: note || null
    });

    if (action === 'do_now') {
      setTodayCount(prev => prev + 1);
      toast.success('Great choice! 🎉');
      
      // Check for trophy unlocks
      const newTrophies = checkAndUnlockTrophies(user.id);
      if (newTrophies.length > 0) {
        toast.success(`🏆 Trophy unlocked: ${newTrophies[0].title}!`);
      }
    } else if (action === 'snooze') {
      toast.info('We\'ll remind you in 2 hours');
    }

    setNote('');
    loadNudges();
  };

  const timeOfDay = getTimeOfDay();
  const greeting = timeOfDay === 'morning' ? 'Good morning' : 
                   timeOfDay === 'afternoon' ? 'Good afternoon' : 
                   'Good evening';

  return (
    <div className="min-h-screen bg-[#F2F2F2] pb-20">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            {greeting}, {user?.name}
          </h1>
          <p style={{ color: '#36454F' }}>
            {format(new Date(), 'EEEE, MMMM d')}
          </p>
        </div>

        <Card className="p-6 mb-6 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
          <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            How's your energy right now?
          </h3>
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span style={{ color: '#36454F' }}>Low</span>
              <span className="text-xl font-bold" style={{ color: '#678DC6' }}>{currentEnergy[0]}/10</span>
              <span style={{ color: '#36454F' }}>High</span>
            </div>
            <Slider
              value={currentEnergy}
              onValueChange={(value) => {
                setCurrentEnergy(value);
                loadNudges();
              }}
              min={1}
              max={10}
              step={1}
              className="w-full"
            />
          </div>
          <Textarea
            placeholder="Add a note about how you're feeling... (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-2"
            style={{ minHeight: '60px' }}
          />
        </Card>

        {nudges.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
              Your nudge for now
            </h3>
            <NudgeCard
              nudge={nudges[0]}
              weather={weather.weatherRaw}
              timeOfDay={timeOfDay}
              onAction={(action) => handleNudgeAction(nudges[0], action)}
            />
          </div>
        )}

        {nudges.length > 1 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
              Coming up next
            </h3>
            <div className="space-y-3">
              {nudges.slice(1, 4).map(nudge => (
                <Card key={nudge.id} className="p-4 bg-white shadow-sm" style={{ borderRadius: '12px' }}>
                  <div className="font-semibold mb-1" style={{ color: '#36454F' }}>{nudge.title}</div>
                  <div className="text-sm" style={{ color: '#36454F', opacity: 0.8 }}>{nudge.category}</div>
                </Card>
              ))}
            </div>
          </div>
        )}

        <Card className="p-6 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
          <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Today's progress
          </h3>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-3xl font-bold" style={{ color: '#88E788' }}>{todayCount}</div>
              <div className="text-sm" style={{ color: '#36454F' }}>Nudges followed</div>
            </div>
            <div>
              <div className="text-3xl font-bold" style={{ color: '#678DC6' }}>{user?.streakDays || 0}</div>
              <div className="text-sm" style={{ color: '#36454F' }}>Day streak</div>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}