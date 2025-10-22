import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideIconComponent, LucideIcons, LucideIconSize } from '../ui-kit/lucide-icon';

@Component({
    standalone: true,
    selector: 'app-footer',
    imports: [CommonModule, LucideIconComponent],
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  public readonly LucideIcons = LucideIcons;
  public readonly LucideIconSize = LucideIconSize;
}
