export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'ai-ml' | 'tools' | 'other';
  icon?: string;
}
