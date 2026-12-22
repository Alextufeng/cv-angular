import { Component } from '@angular/core';
import { LucideIconComponent, LucideIcons } from '@cv/ui';
import { RESPONSIBILITIES_DATA } from './data/data';
import { ResponsibilityColumn } from './models/models';

@Component({
  standalone: true,
  selector: 'app-responsibilities',
  templateUrl: './responsibilities.component.html',
  styleUrls: ['./responsibilities.component.scss'],
  imports: [LucideIconComponent],
})
export class ResponsibilitiesComponent {
  public readonly responsibilitiesData: ResponsibilityColumn =
    RESPONSIBILITIES_DATA;
  public readonly LucideIcons = LucideIcons;
}
