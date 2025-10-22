import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideIconComponent, LucideIcons } from 'src/app/core/ui-kit/lucide-icon';

@Component({
    standalone: true,
    selector: 'app-education',
    imports: [CommonModule, LucideIconComponent],
    templateUrl: './education.component.html',
    styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  public readonly LucideIcons = LucideIcons;
}
