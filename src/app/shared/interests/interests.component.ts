import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  ViewContainerRef,
  inject
} from '@angular/core';
import { InterestsItemComponent } from './interests-item/interests-item.component';
import { InterestsItem } from './models/models';
import { InterestsService } from './services/interests.service';

@Component({
    standalone: true,
    selector: 'app-interests',
    imports: [CommonModule, InterestsItemComponent],
    templateUrl: './interests.component.html',
    styleUrls: ['./interests.component.scss'],
    changeDetection: ChangeDetectionStrategy.Default
})
export class InterestsComponent implements OnInit {
  public item?: InterestsItem;

  private interestsService = inject(InterestsService);

  private cdr = inject(ChangeDetectorRef);

  private destroyRef = inject(DestroyRef);

  private vr = inject(ViewContainerRef);

  ngOnInit() {
    this.item = this.interestsService.getData();
  }

  left(): void {
    this.item = this.interestsService.slidingLeft();
    this.interestsService.changeItem$.next(this.item);
  }

  right(): void {
    this.item = this.interestsService.slidingRight();
    this.interestsService.changeItem$.next(this.item);
  }
}
