import { useNavigate, useLocation } from 'react-router-dom';
import { Home, History, Trophy, Settings } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/rewards', icon: Trophy, label: 'Rewards' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg"
      style={{ borderColor: '#678DC6' }}
    >
      <div className="max-w-2xl mx-auto flex justify-around items-center h-16">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
              style={{
                color: isActive ? '#678DC6' : '#36454F',
                opacity: isActive ? 1 : 0.6
              }}
              aria-label={label}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}