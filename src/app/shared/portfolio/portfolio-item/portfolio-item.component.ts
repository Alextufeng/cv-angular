import { Component, input } from '@angular/core';
import { PortfolioItem } from '../models/models';

@Component({
  standalone: true,
  selector: 'app-portfolio-item',
  templateUrl: './portfolio-item.component.html',
  styleUrls: ['./portfolio-item.component.scss'],
  imports: [],
})
export class PortfolioItemComponent {
  public readonly portfolioItem = input.required<PortfolioItem>();
}
