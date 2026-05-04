import { Icons } from '@cv/ui';

export interface SkillItem {
  id: number;
  icon: Icons;
  name: string;
}

export interface SkillColumn {
  id: number;
  column: SkillItem[];
}
