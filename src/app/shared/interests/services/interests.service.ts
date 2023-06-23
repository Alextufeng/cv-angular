import { Injectable } from '@angular/core';
import { InterestsItem } from '../models/models';
import { INTERESTS_DATA } from '../data/data';

@Injectable({
  providedIn: 'root',
})
export class InterestsService {
  public items: InterestsItem[] = INTERESTS_DATA;

  public getData() {
    return this.items;
  }
}
