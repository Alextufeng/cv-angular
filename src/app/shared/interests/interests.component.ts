import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Input,
  OnInit,
  Output,
  ViewChild,
  ViewContainerRef,
  ViewRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterestsItemComponent } from './interests-item/interests-item.component';
import { InterestsService } from './services/interests.service';
import { InterestsItem } from './models/models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-interests',
  standalone: true,
  imports: [CommonModule, InterestsItemComponent],
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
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
