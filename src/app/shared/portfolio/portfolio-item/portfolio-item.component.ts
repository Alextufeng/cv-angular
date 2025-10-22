import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioItem } from '../models/models';

@Component({
    standalone: true,
    selector: 'app-portfolio-item',
    imports: [CommonModule],
    templateUrl: './portfolio-item.component.html',
    styleUrls: ['./portfolio-item.component.scss']
})
export class PortfolioItemComponent implements OnInit {
  @Input() public portfolioItem!: PortfolioItem;

  public id = '';

  public title = '';

  public image = '';

  public about = '';

  public link = '';

  ngOnInit(): void {
    if (this.portfolioItem) {
      this.id = this.portfolioItem.id;
      this.title = this.portfolioItem.title;
      this.image = this.portfolioItem.image;
      this.about = this.portfolioItem.about;
      this.link = this.portfolioItem.link;
    }
  }
}
