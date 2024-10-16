import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PortfolioComponent } from './shared/portfolio/portfolio.component';
import { InterestsComponent } from './shared/interests/interests.component';
import { SkillsComponent } from './shared/skills/skills.component';
import { EducationComponent } from './shared/education/education.component';
import { MatIconModule } from '@angular/material/icon';
import { ResponsibilitiesComponent } from './shared/responsibilities/responsibilities.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HeaderComponent,
    FooterComponent,
    BrowserAnimationsModule,
    EducationComponent,
    SkillsComponent,
    ResponsibilitiesComponent,
    PortfolioComponent,
    InterestsComponent,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
