import { Component } from '@angular/core';
import { LucideIconComponent, LucideIcons, LucideIconSize } from '@cv/ui';

@Component({
  standalone: true,
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  imports: [LucideIconComponent],
})
export class FooterComponent {
  public readonly LucideIcons = LucideIcons;
  public readonly LucideIconSize = LucideIconSize;
}
