import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioItem } from './models/models';
import { PortfolioService } from './services/portfolio.service';
import { PortfolioItemComponent } from './portfolio-item/portfolio-item.component';

@Component({
    standalone: true,
    selector: 'app-portfolio',
    imports: [CommonModule, PortfolioItemComponent],
    templateUrl: './portfolio.component.html',
    styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  public portfolioList: PortfolioItem[] = [];

  public portfolioService = inject(PortfolioService);

  ngOnInit(): void {
    this.portfolioList = this.portfolioService.getData();
  }
}
