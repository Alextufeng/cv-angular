import { Component, OnInit } from '@angular/core';
import { IconsSingleService } from './core/services/icons-single.service';
import { angularIcon, cssIcon, figmaIcon, gitHubIcon, htmlIcon, javaScriptIcon, material, photoShopIcon, scssIcon, taiga, typeScriptIcon, webpackIcon } from 'src/assets/icons/skill-icons';
import { art, family, sport, tattoo, travel } from 'src/assets/icons/interest-icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'CV';

  constructor (private iconService: IconsSingleService) {}

  ngOnInit () {
    this.initIcons();
  }

  private initIcons(): void {
    this.iconService.add("html", htmlIcon);
    this.iconService.add("css", cssIcon);
    this.iconService.add("scss", scssIcon);
    this.iconService.add("js", javaScriptIcon);
    this.iconService.add("ts", typeScriptIcon);
    this.iconService.add("wp", webpackIcon);
    this.iconService.add("git", gitHubIcon);
    this.iconService.add("figma", figmaIcon);
    this.iconService.add("ps", photoShopIcon);
    this.iconService.add("angular", angularIcon);
    this.iconService.add("family", family);
    this.iconService.add("travel", travel);
    this.iconService.add("tattoo", tattoo);
    this.iconService.add("art", art);
    this.iconService.add("sport", sport);
    this.iconService.add("taiga", taiga);
    this.iconService.add("material", material);
  }

}
