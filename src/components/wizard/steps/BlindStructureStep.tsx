
import React from 'react';
import { EnhancedLevelEditor } from '@/components/level-editor/EnhancedLevelEditor';
import type { WizardData } from '@/types/wizard';
import type { TournamentLevel } from '@/types/tournament';

interface BlindStructureStepProps {
  data: WizardData;
  onUpdate: (data: Partial<WizardData>) => void;
}

export function BlindStructureStep({ data, onUpdate }: BlindStructureStepProps) {
  const handleLevelsChange = (levels: TournamentLevel[]) => {
    onUpdate({ levels });
  };

  return (
    <div className="space-y-6">
      <EnhancedLevelEditor 
        levels={data.levels || []} 
        onLevelsChange={handleLevelsChange}
      />
    </div>
  );
}
