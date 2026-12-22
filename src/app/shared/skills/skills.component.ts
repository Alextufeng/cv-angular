import { Component } from '@angular/core';
import { IconComponent } from '@cv/ui';
import { SKILLS_DATA } from './data/data';
import { SkillColumn } from './models/models';

@Component({
  standalone: true,
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  imports: [IconComponent],
})
export class SkillsComponent {
  public readonly skillColumns: SkillColumn[] = SKILLS_DATA;
}
