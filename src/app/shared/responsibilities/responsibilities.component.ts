import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResponsibilitiesData } from './responsibilities.const';

@Component({
  selector: 'app-responsibilities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './responsibilities.component.html',
  styleUrls: ['./responsibilities.component.scss']
})
export class ResponsibilitiesComponent {
  public readonly responsibilitiesData = ResponsibilitiesData;
}
