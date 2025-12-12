import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { deleteUserData } from '@/lib/localStorage';
import { toast } from 'sonner';
import BottomNav from '@/components/BottomNav';

export default function Settings() {
  const { user, signOut, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSaveProfile = () => {
    updateUserProfile({ name });
    toast.success('Profile updated!');
  };

  const handleDeleteData = () => {
    if (user) {
      deleteUserData(user.id);
      toast.success('Your data has been deleted');
      signOut();
      navigate('/welcome');
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] pb-20">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
          Settings
        </h1>

        <Card className="p-6 mb-4 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Profile
          </h3>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" style={{ color: '#36454F' }}>Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
                style={{ minHeight: '44px' }}
              />
            </div>

            <div>
              <Label htmlFor="email" style={{ color: '#36454F' }}>Email</Label>
              <Input
                id="email"
                value={user?.email || ''}
                disabled
                className="mt-1"
                style={{ minHeight: '44px', opacity: 0.6 }}
              />
            </div>

            <Button
              onClick={handleSaveProfile}
              className="w-full"
              style={{
                backgroundColor: '#88E788',
                color: '#36454F',
                minHeight: '44px',
                borderRadius: '8px'
              }}
            >
              Save Changes
            </Button>
          </div>
        </Card>

        <Card className="p-6 mb-4 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Preferences
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold" style={{ color: '#36454F' }}>Notifications</div>
                <div className="text-sm" style={{ color: '#36454F', opacity: 0.8 }}>Receive nudge reminders</div>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold" style={{ color: '#36454F' }}>High Contrast Mode</div>
                <div className="text-sm" style={{ color: '#36454F', opacity: 0.8 }}>Improve readability</div>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-4 bg-white shadow-sm" style={{ borderRadius: '16px' }}>
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif', color: '#36454F' }}>
            Privacy & Data
          </h3>
          
          <div className="space-y-4">
            <p className="text-sm" style={{ color: '#36454F' }}>
              Your data is stored locally on your device. We respect your privacy and never share your information.
            </p>

            {!showDeleteConfirm ? (
              <Button
                onClick={() => setShowDeleteConfirm(true)}
                variant="outline"
                className="w-full"
                style={{
                  borderColor: '#BF212F',
                  color: '#BF212F',
                  minHeight: '44px',
                  borderRadius: '8px',
                  backgroundColor: 'transparent'
                }}
              >
                Delete My Data
              </Button>
            ) : (
              <div className="space-y-2">
                <p className="text-sm font-semibold" style={{ color: '#BF212F' }}>
                  Are you sure? This action cannot be undone.
                </p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowDeleteConfirm(false)}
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
                    Cancel
                  </Button>
                  <Button
                    onClick={handleDeleteData}
                    className="flex-1"
                    style={{
                      backgroundColor: '#BF212F',
                      color: 'white',
                      minHeight: '44px',
                      borderRadius: '8px'
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Button
          onClick={() => {
            signOut();
            navigate('/welcome');
          }}
          variant="outline"
          className="w-full"
          style={{
            borderColor: '#678DC6',
            color: '#36454F',
            minHeight: '44px',
            borderRadius: '8px',
            backgroundColor: 'transparent'
          }}
        >
          Sign Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}