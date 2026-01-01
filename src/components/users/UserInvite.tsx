import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Modal } from '@/components/ui/Modal';
import { 
  UserPlus, 
  Mail, 
  ShieldCheck,
  Send
} from 'lucide-react';

interface UserInviteProps {
  onInvite: (userData: { email: string; role: string }) => void;
}

export function UserInvite({ onInvite }: UserInviteProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('viewer');

  const handleInvite = () => {
    if (!email) return;
    
    onInvite({ email, role });
    setEmail('');
    setRole('viewer');
    setIsModalOpen(false);
  };

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>
        <UserPlus className="w-5 h-5 mr-2" />
        Invite User
      </Button>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Invite New User"
      >
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-blue-500 dark:text-blue-400 mr-2" />
              <p className="text-sm text-blue-700 dark:text-blue-300">
                An invitation email will be sent to the user with instructions to set up their account.
              </p>
            </div>
          </div>

          <Input
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            placeholder="user@example.com"
            icon={<Mail className="w-5 h-5" />}
          />

          <Select
            value={role}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRole(e.target.value)}
            options={[
              { value: 'admin', label: 'Administrator' },
              { value: 'analyst', label: 'Analyst' },
              { value: 'viewer', label: 'Viewer' }
            ]}
            icon={<ShieldCheck className="w-5 h-5" />}
          />

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleInvite}
              disabled={!email}
            >
              <Send className="w-5 h-5 mr-2" />
              Send Invitation
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}