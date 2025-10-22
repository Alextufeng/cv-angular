import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Input,
} from '@angular/core';

import {
  LucideIcons,
  LucideIconSize,
  LucideStrokeWidth,
} from './lucide-icons.const';
import { LucideIconModule } from './lucide-icon.module';

@Component({
  standalone: true,
  selector: 'app-lucide-icon',
  templateUrl: './lucide-icon.component.html',
  styleUrl: './lucide-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideIconModule],
})
export class LucideIconComponent {
  @Input() public iconName: LucideIcons | string = '';
  @Input() public size: LucideIconSize = LucideIconSize.DEFAULT;
  @Input() public color = 'currentColor';

  public readonly strokeWidth_ = computed(
    () =>
      LucideStrokeWidth[this.size] || LucideStrokeWidth[LucideIconSize.DEFAULT],
  );
}
