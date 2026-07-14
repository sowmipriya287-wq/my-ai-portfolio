import React from 'react';
import type { Skill } from '../../types/skill';
import { Card } from '../ui/Card';

interface SkillCardProps {
  skill: Skill;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <Card className="skill-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <span style={{ fontWeight: 600, color: '#ffffff' }}>{skill.name}</span>
      <span style={{ fontSize: '0.75rem', color: '#818cf8', marginTop: '0.5rem' }}>{skill.level}%</span>
    </Card>
  );
};
