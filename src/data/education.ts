export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export const education: EducationItem[] = [
  {
    id: '1',
    degree: 'Master of Science in Artificial Intelligence',
    institution: 'A Tech University',
    period: '2024 - 2026',
    description: 'Specialization in Machine Learning, Deep Learning, and NLP.',
  },
  {
    id: '2',
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Engineering College',
    period: '2020 - 2024',
    description: 'Graduated with honors, focusing on Software Engineering and Algorithms.',
  }
];
