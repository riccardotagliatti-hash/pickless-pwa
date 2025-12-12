import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function Splash() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        if (user) {
          navigate('/dashboard');
        } else {
          navigate('/welcome');
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #678DC6 0%, #88E788 100%)' }}>
      <div className="text-center animate-in fade-in duration-700">
        <h1 className="text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
          Pickless
        </h1>
        <p className="text-xl text-white/90">Your gentle daily nudge</p>
      </div>
    </div>
  );
}