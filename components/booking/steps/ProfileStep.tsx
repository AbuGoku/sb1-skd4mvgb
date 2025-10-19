'use client';

import { motion } from 'framer-motion';
import { Box, Package, Home, Users } from 'lucide-react';
import { MoveProfile } from '@/lib/types';

interface ProfileStepProps {
  onSelect: (profile: MoveProfile) => void;
}

export function ProfileStep({ onSelect }: ProfileStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">What are you moving?</h1>
        <p className="text-[--color-muted]">Choose the option that best describes your move</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ProfileCard
          icon={<Box className="w-8 h-8" />}
          title="One item"
          description="Single piece of furniture or appliance"
          onClick={() => onSelect('single_item')}
        />
        <ProfileCard
          icon={<Package className="w-8 h-8" />}
          title="A few items"
          description="Multiple pieces plus some boxes"
          onClick={() => onSelect('few_items')}
        />
        <ProfileCard
          icon={<Home className="w-8 h-8" />}
          title="My whole place"
          description="Complete house or flat move"
          onClick={() => onSelect('whole_place')}
        />
        <ProfileCard
          icon={<Users className="w-8 h-8" />}
          title="A group move"
          description="Multiple people, multiple locations"
          onClick={() => onSelect('group')}
        />
      </div>
    </motion.div>
  );
}

interface ProfileCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

function ProfileCard({ icon, title, description, onClick }: ProfileCardProps) {
  return (
    <button
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="p-6 rounded-lg border-2 border-white/10 bg-[--color-surface-elev] hover:border-primary/50 transition-all text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] group"
    >
      <div className="flex flex-col items-start gap-3">
        <div className="text-[--color-muted] group-hover:text-primary transition-colors">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-1 text-[--color-text]">{title}</h3>
          <p className="text-sm text-[--color-muted]">{description}</p>
        </div>
      </div>
    </button>
  );
}
