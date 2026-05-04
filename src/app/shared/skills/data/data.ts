import { Icons } from '@cv/ui';
import { SkillColumn } from '../models/models';

export const SKILLS_DATA: SkillColumn[] = [
  {
    id: 1,
    column: [
      { id: 1, icon: Icons.ANGULAR, name: 'Angular' },
      { id: 2, icon: Icons.HTML, name: 'HTML' },
      { id: 3, icon: Icons.CSS, name: 'CSS' },
      { id: 4, icon: Icons.SCSS, name: 'SCSS' },
      { id: 5, icon: Icons.JS, name: 'JavaScript' },
      { id: 6, icon: Icons.TS, name: 'TypeScript' },
      { id: 7, icon: Icons.TAIGA, name: 'Taiga UI' },
    ],
  },
  {
    id: 2,
    column: [
      { id: 1, icon: Icons.MATERIAL, name: 'Material UI' },
      { id: 2, icon: Icons.WEBPACK, name: 'Webpack' },
      { id: 3, icon: Icons.GITHUB, name: 'GitHub' },
      { id: 4, icon: Icons.FIGMA, name: 'Figma' },
      { id: 5, icon: Icons.PHOTOSHOP, name: 'PhotoShop' },
      { id: 6, icon: Icons.VUE, name: 'Vue.js' },
    ],
  },
];
