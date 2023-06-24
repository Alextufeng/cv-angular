import { Injectable } from '@angular/core';
import { InterestsItem } from '../models/models';
import { INTERESTS_DATA, PHOTO_COUNT } from '../data/data';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InterestsService {
  public items: InterestsItem[] = INTERESTS_DATA;

  public amount: number = PHOTO_COUNT;

  public item?: InterestsItem;

  public count: number = Number(localStorage.getItem('card'))
    ? Number(localStorage.getItem('card'))
    : 1;

  public getData(): InterestsItem {
    this.item = this.items[this.count - 1];
    return this.item;
  }

  public slidingRight(): InterestsItem {
    if (this.count < 5) {
      this.count++;
    } else {
      this.count = 1;
    }

    localStorage.setItem('card', JSON.stringify(this.count));
    console.log(this.count);
    return this.getData();
  }

  public slidingLeft(): InterestsItem {
    if (this.count > 1) {
      this.count--;
    } else {
      this.count = 5;
    }
    localStorage.setItem('card', JSON.stringify(this.count));
    console.log(this.count);
    return this.getData();
  }
}
