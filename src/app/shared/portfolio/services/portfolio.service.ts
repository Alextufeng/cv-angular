import { Injectable } from '@angular/core';
import { PortfolioItem } from '../models/models';
import { PORTFOLIO_DATA } from '../data/data';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  public items: PortfolioItem[] = PORTFOLIO_DATA;

  public getData() {
    return this.items;
  }
}
