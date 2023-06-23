import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterestsItem } from '../models/models';

@Component({
  selector: 'app-interests-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './interests-item.component.html',
  styleUrls: ['./interests-item.component.scss'],
})
export class InterestsItemComponent implements OnInit {
  @Input() public interestsItem!: InterestsItem;

  @Input() type = '';

  public id = '';

  public title = '';

  public about = '';

  public image = '';

  public read = false;
  public travel = false;
  public movie = false;
  public art = false;
  public sport = false;

  ngOnInit(): void {
    if (this.interestsItem) {
      this.id = this.interestsItem.id;
      this.title = this.interestsItem.title;
      this.about = this.interestsItem.about;
      this.image = this.interestsItem.image;
    }
    this.setIcon();
  }

  private setIcon(): void {
    switch (this.type) {
      case 'read':
        this.read = true;
        break;
      case 'travel':
        this.travel = true;
        break;
      case 'movie':
        this.movie = true;
        break;
      case 'art':
        this.art = true;
        break;
      case 'sport':
        this.sport = true;
        break;
      default:
        this.read = false;
        this.travel = false;
        this.movie = false;
        this.art = false;
        this.sport = false;
    }
  }
}
