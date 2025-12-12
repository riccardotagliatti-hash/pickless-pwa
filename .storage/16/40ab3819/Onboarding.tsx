import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const GOALS = [
  'Better sleep',
  'More energy',
  'Less stress',
  'Healthier eating',
  'Stay focused',
  'Connect with others',
  'Build routines',
  'Self-care'
];

const TIME_SLOTS = [
  { id: 'morning', label: 'Morning', time: '6AM - 12PM' },
  { id: 'afternoon', label: 'Afternoon', time: '12PM - 6PM' },
  { id: 'evening', label: 'Evening', time: '6PM - 12AM' }
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [baselineEnergy, setBaselineEnergy] = useState([5]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const { updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const toggleTime = (time: string) => {
    setSelectedTimes(prev =>
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const handleComplete = () => {
    updateUserProfile({
      baselineEnergy: baselineEnergy[0],
      goals: selectedGoals,
      preferredNudgeTimes: selectedTimes
    });
    toast.success('Profile setup complete!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 mt-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Let's personalize Pickless
          </h1>
          <p style={{ color: '#36454F' }}>Step {step} of 3</p>
        </div>

        {step === 1 && (
          <Card className="p-8 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
              How's your energy today?
            </h2>
            <p className="mb-8" style={{ color: '#36454F' }}>
              This helps us understand your baseline and give you better nudges.
            </p>

            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span style={{ color: '#36454F' }}>Low energy</span>
                <span className="text-2xl font-bold" style={{ color: '#678DC6' }}>{baselineEnergy[0]}</span>
                <span style={{ color: '#36454F' }}>High energy</span>
              </div>
              <Slider
                value={baselineEnergy}
                onValueChange={setBaselineEnergy}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full"
              style={{ 
                backgroundColor: '#88E788', 
                color: '#36454F',
                minHeight: '44px',
                borderRadius: '8px'
              }}
            >
              Continue
            </Button>
          </Card>
        )}

        {step === 2 && (
          <Card className="p-8 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
              What are your goals?
            </h2>
            <p className="mb-6" style={{ color: '#36454F' }}>
              Select all that apply. We'll tailor nudges to help you achieve them.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {GOALS.map(goal => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className="p-4 rounded-lg border-2 transition-all text-left"
                  style={{
                    borderColor: selectedGoals.includes(goal) ? '#88E788' : '#678DC6',
                    backgroundColor: selectedGoals.includes(goal) ? '#88E788' : 'transparent',
                    color: '#36454F',
                    minHeight: '44px'
                  }}
                >
                  {goal}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
                style={{ 
                  borderColor: '#678DC6',
                  color: '#36454F',
                  minHeight: '44px',
                  borderRadius: '8px',
                  backgroundColor: 'transparent'
                }}
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={selectedGoals.length === 0}
                className="flex-1"
                style={{ 
                  backgroundColor: '#88E788', 
                  color: '#36454F',
                  minHeight: '44px',
                  borderRadius: '8px'
                }}
              >
                Continue
              </Button>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card className="p-8 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
              When do you want nudges?
            </h2>
            <p className="mb-6" style={{ color: '#36454F' }}>
              Choose the times when you're most open to suggestions.
            </p>

            <div className="space-y-3 mb-8">
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot.id}
                  onClick={() => toggleTime(slot.id)}
                  className="w-full p-4 rounded-lg border-2 transition-all text-left"
                  style={{
                    borderColor: selectedTimes.includes(slot.id) ? '#88E788' : '#678DC6',
                    backgroundColor: selectedTimes.includes(slot.id) ? '#88E788' : 'transparent',
                    color: '#36454F',
                    minHeight: '44px'
                  }}
                >
                  <div className="font-semibold">{slot.label}</div>
                  <div className="text-sm opacity-75">{slot.time}</div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1"
                style={{ 
                  borderColor: '#678DC6',
                  color: '#36454F',
                  minHeight: '44px',
                  borderRadius: '8px',
                  backgroundColor: 'transparent'
                }}
              >
                Back
              </Button>
              <Button
                onClick={handleComplete}
                disabled={selectedTimes.length === 0}
                className="flex-1"
                style={{ 
                  backgroundColor: '#88E788', 
                  color: '#36454F',
                  minHeight: '44px',
                  borderRadius: '8px'
                }}
              >
                Get Started
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}