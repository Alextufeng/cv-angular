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
import { LUCIDE_ICONS_CONFIG } from './lucide-icon.config';
import {
  LUCIDE_ICONS,
  LucideAngularModule,
  LucideIconProvider,
} from 'lucide-angular';

@Component({
  standalone: true,
  selector: 'ui-lucide-icon',
  templateUrl: './lucide-icon.component.html',
  styleUrl: './lucide-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: LUCIDE_ICONS,
      useValue: new LucideIconProvider(LUCIDE_ICONS_CONFIG),
      multi: true,
    },
  ],
  imports: [LucideAngularModule],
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
