import { Component } from '@angular/core';
import { FooterComponent } from './core/footer/footer.component';
import { HeaderComponent } from './core/header/header.component';
import { PreloaderComponent } from './core/preloader/preloader.component';
import { EducationComponent } from './shared/education/education.component';
import { PortfolioComponent } from './shared/portfolio/portfolio.component';
import { ResponsibilitiesComponent } from './shared/responsibilities/responsibilities.component';
import { SkillsComponent } from './shared/skills/skills.component';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    PreloaderComponent,
    HeaderComponent,
    FooterComponent,
    EducationComponent,
    SkillsComponent,
    ResponsibilitiesComponent,
    PortfolioComponent,
  ],
})
export class AppComponent {
  title = 'CV';
}
