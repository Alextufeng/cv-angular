import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterestsItemComponent } from './interests-item/interests-item.component';
import { InterestsService } from './services/interests.service';
import { InterestsItem } from './models/models';

@Component({
  selector: 'app-interests',
  standalone: true,
  imports: [CommonModule, InterestsItemComponent],
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
})
export class InterestsComponent implements OnInit {
  @Output() public interestsList: InterestsItem[] = [];

  @Output() public item?: InterestsItem;

  public number?: number;

  private interestsService = inject(InterestsService);

  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): InterestsItem {
    this.number = this.interestsService.count;
    this.item = this.interestsService.getData();
    console.log(this.number);
    this.cdr.detectChanges();
    return this.item;
  }

  left(): InterestsItem {
    this.item = this.interestsService.slidingLeft();
    console.log(this.item);

    return this.item;
  }

  right(): InterestsItem {
    this.item = this.interestsService.slidingRight();
    console.log(this.item);

    return this.item;
  }
}
