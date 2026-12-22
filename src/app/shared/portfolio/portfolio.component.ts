import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from './data/data';
import { PortfolioItem } from './models/models';
import { PortfolioItemComponent } from './portfolio-item/portfolio-item.component';

@Component({
  standalone: true,
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
  imports: [PortfolioItemComponent],
})
export class PortfolioComponent {
  public portfolioList: PortfolioItem[] = PORTFOLIO_DATA;
}
