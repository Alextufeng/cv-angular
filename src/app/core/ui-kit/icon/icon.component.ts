import { Component, computed, input } from '@angular/core';

import { Icons } from './icon.const';

@Component({
  standalone: true,
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
})
export class IconComponent {
  public readonly iconName = input<Icons | string>('');

  public readonly iconPath_ = computed(() => {
    return `/assets/icons/icons-sprite.svg#${this.iconName()}`;
  });
}
