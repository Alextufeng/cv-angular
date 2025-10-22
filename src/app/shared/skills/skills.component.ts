import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent, Icons } from 'src/app/core/ui-kit/icon';

@Component({
    standalone: true,
    selector: 'app-skills',
    imports: [CommonModule, IconComponent],
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  public readonly Icons = Icons;
}
