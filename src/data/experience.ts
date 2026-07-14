export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: '1',
    role: 'AI Engineer',
    company: 'Innovative AI Corp',
    period: '2024 - Present',
    description: [
      'Developed autonomous AI agents integrating LLMs.',
      'Built web interfaces using React and TypeScript.'
    ]
  }
];
