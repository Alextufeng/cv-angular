import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent, Icons } from '@cv/ui';

@Component({
  standalone: true,
  selector: 'app-skills',
  imports: [CommonModule, IconComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent {
  public readonly Icons = Icons;
}
