import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResponsibilitiesData } from './responsibilities.const';
import { LucideIconComponent, LucideIcons } from 'src/app/core/ui-kit/lucide-icon';

@Component({
    standalone: true,
    selector: 'app-responsibilities',
    imports: [CommonModule, LucideIconComponent],
    templateUrl: './responsibilities.component.html',
    styleUrls: ['./responsibilities.component.scss']
})
export class ResponsibilitiesComponent {
  public readonly responsibilitiesData = ResponsibilitiesData;
  public readonly LucideIcons = LucideIcons;
}
