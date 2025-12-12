import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SignupModal from '@/components/auth/SignupModal';
import LoginModal from '@/components/auth/LoginModal';

export default function Welcome() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-[#F2F2F2] p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Welcome to Pickless
          </h1>
          <p className="text-lg" style={{ color: '#36454F' }}>
            Your gentle daily nudge towards better decisions
          </p>
        </div>

        <div className="space-y-6 mb-12">
          <Card className="p-6 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="flex items-start gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
                  Micro-decisions, Macro-impact
                </h3>
                <p style={{ color: '#36454F' }}>
                  Small, context-aware suggestions that fit your life. No pressure, just gentle nudges when you need them.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="flex items-start gap-4">
              <div className="text-4xl">🌤️</div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
                  Context-aware
                </h3>
                <p style={{ color: '#36454F' }}>
                  Nudges adapt to your energy, sleep, weather, and time of day. The right suggestion at the right moment.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="flex items-start gap-4">
              <div className="text-4xl">🌱</div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
                  Personal growth
                </h3>
                <p style={{ color: '#36454F' }}>
                  Track your progress, earn trophies, and watch your wellbeing improve. Celebrate every small win.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Button
            onClick={() => setShowSignup(true)}
            className="w-full h-12 text-lg font-semibold"
            style={{ 
              backgroundColor: '#88E788', 
              color: '#36454F',
              borderRadius: '8px'
            }}
          >
            Get Started
          </Button>
          
          <Button
            onClick={() => setShowLogin(true)}
            variant="outline"
            className="w-full h-12 text-lg font-semibold"
            style={{ 
              borderColor: '#678DC6',
              color: '#36454F',
              borderRadius: '8px',
              backgroundColor: 'transparent'
            }}
          >
            I already have an account
          </Button>
        </div>
      </div>

      <SignupModal open={showSignup} onClose={() => setShowSignup(false)} />
      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />
    </div>
  );
}