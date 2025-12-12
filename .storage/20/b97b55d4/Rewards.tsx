import { useAuth } from '@/contexts/AuthContext';
import { getUserTrophies, getAllTrophies, getUserHistory } from '@/lib/localStorage';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Lock } from 'lucide-react';
import { toast } from 'sonner';
import BottomNav from '@/components/BottomNav';

export default function Rewards() {
  const { user } = useAuth();
  
  if (!user) return null;

  const userTrophies = getUserTrophies(user.id);
  const allTrophies = getAllTrophies();
  const history = getUserHistory(user.id);
  
  const unlockedTrophyIds = userTrophies.map(t => t.trophyId);

  const handleShare = (trophy: typeof allTrophies[0]) => {
    if (navigator.share) {
      navigator.share({
        title: `Pickless Trophy: ${trophy.title}`,
        text: trophy.shareMessage,
        url: window.location.origin
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(trophy.shareMessage);
      toast.success('Share message copied to clipboard!');
    }
  };

  const getProgress = (trophyId: string): { current: number; total: number } | null => {
    const completedCount = history.filter(h => h.action === 'do_now').length;
    
    switch (trophyId) {
      case 'trophy_first_nudge':
        return { current: Math.min(completedCount, 1), total: 1 };
      case 'trophy_3_days':
        return { current: Math.min(user.streakDays, 3), total: 3 };
      case 'trophy_7_days':
        return { current: Math.min(user.streakDays, 7), total: 7 };
      case 'trophy_30_days':
        return { current: Math.min(user.streakDays, 30), total: 30 };
      case 'trophy_100_nudges':
        return { current: Math.min(completedCount, 100), total: 100 };
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] pb-20">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
          Your Trophies
        </h1>
        <p className="mb-8" style={{ color: '#36454F' }}>
          {unlockedTrophyIds.length} of {allTrophies.length} unlocked
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allTrophies.map(trophy => {
            const isUnlocked = unlockedTrophyIds.includes(trophy.id);
            const progress = getProgress(trophy.id);

            return (
              <Card
                key={trophy.id}
                className="p-6 bg-white shadow-sm"
                style={{
                  borderRadius: '16px',
                  opacity: isUnlocked ? 1 : 0.6
                }}
              >
                <div className="text-center mb-4">
                  <div className="text-5xl mb-3">{isUnlocked ? trophy.icon : '🔒'}</div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
                    {trophy.title}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: '#36454F', opacity: 0.8 }}>
                    {trophy.description}
                  </p>
                </div>

                {!isUnlocked && progress && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1" style={{ color: '#36454F' }}>
                      <span>Progress</span>
                      <span>{progress.current}/{progress.total}</span>
                    </div>
                    <div className="w-full h-2 rounded-full" style={{ backgroundColor: '#F2F2F2' }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          backgroundColor: '#88E788',
                          width: `${(progress.current / progress.total) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                )}

                {isUnlocked && (
                  <Button
                    onClick={() => handleShare(trophy)}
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
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </Button>
                )}

                {!isUnlocked && (
                  <div className="flex items-center justify-center gap-2 text-sm" style={{ color: '#36454F', opacity: 0.6 }}>
                    <Lock className="w-4 h-4" />
                    <span>Locked</span>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}