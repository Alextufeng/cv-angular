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
      { id: 8, icon: Icons.MATERIAL, name: 'Material UI' },
      { id: 9, icon: Icons.VUE, name: 'Vue.js' },
    ],
  },
  {
    id: 2,
    column: [
      { id: 1, icon: Icons.GITHUB, name: 'GitHub' },
      { id: 2, icon: Icons.GITLAB, name: 'GitLab' },
      { id: 3, icon: Icons.WEBPACK, name: 'Webpack' },
      { id: 4, icon: Icons.NX, name: 'Nx (Monorepo)' },
      { id: 5, icon: Icons.RXJS, name: 'RxJS' },
      { id: 6, icon: Icons.NGRX, name: 'NgRx' },
      { id: 7, icon: Icons.WEB_SOCKET, name: 'WebSocket' },
      { id: 8, icon: Icons.FIGMA, name: 'Figma' },
      { id: 9, icon: Icons.PHOTOSHOP, name: 'PhotoShop' },
    ],
  },
];
