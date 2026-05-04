import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideIconComponent, LucideIcons, LucideIconSize } from '@cv/ui';

@Component({
  standalone: true,
  selector: 'app-footer',
  imports: [CommonModule, LucideIconComponent],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  public readonly LucideIcons = LucideIcons;
  public readonly LucideIconSize = LucideIconSize;
}
