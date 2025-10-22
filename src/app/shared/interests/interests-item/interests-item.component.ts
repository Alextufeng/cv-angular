import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Input,
  OnInit,
  inject
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IconComponent } from 'src/app/core/ui-kit/icon';
import { InterestsItem } from '../models/models';
import { InterestsService } from '../services/interests.service';

@Component({
    standalone: true,
    selector: 'app-interests-item',
    imports: [CommonModule, IconComponent],
    templateUrl: './interests-item.component.html',
    styleUrls: ['./interests-item.component.scss']
})
export class InterestsItemComponent implements OnInit {
  @Input() public interestsItem?: InterestsItem;
  @Input() type?: string;

  public id?: number;
  public photoIcon = '';
  public title?: string;
  public about?: string;
  public image?: string;

  public family = false;
  public travel = false;
  public tattoo = false;
  public art = false;
  public sport = false;

  private interestsService = inject(InterestsService);

  private cdr = inject(ChangeDetectorRef);

  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.interestsService.changeItem$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((item) => {
        this.interestsItem = item;
        if (this.interestsItem) {
          this.id = this.interestsItem.id;
          this.title = this.interestsItem.title;
          this.about = this.interestsItem.about;
          this.image = this.interestsItem.image;
          this.photoIcon = this.interestsItem.photoIcon;
        }
        this.setIcon();
        this.cdr.markForCheck();
      });
  }

  private setIcon(): void {
    switch (this.interestsItem?.title) {
      case 'family':
        this.travel = this.tattoo = this.art = this.sport = false;
        this.family = true;
        break;
      case 'travel':
        this.family = this.tattoo = this.art = this.sport = false;
        this.travel = true;
        break;
      case 'tattoo':
        this.family = this.travel = this.art = this.sport = false;
        this.tattoo = true;
        break;
      case 'art':
        this.family = this.travel = this.tattoo = this.sport = false;
        this.art = true;
        break;
      case 'sport':
        this.family = this.travel = this.tattoo = this.art = false;
        this.sport = true;
        break;
      default:
        this.family = this.travel = this.tattoo = this.art = this.sport = false;
    }
  }
}
