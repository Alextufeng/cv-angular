import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterestsItemComponent } from './interests-item/interests-item.component';
import { InterestsService } from './services/interests.service';
import { InterestsItem } from './models/models';

@Component({
  selector: 'app-interests',
  standalone: true,
  imports: [CommonModule, InterestsItemComponent],
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent implements OnInit {
  public interestsList: InterestsItem[] = [];

  public interestsService = inject(InterestsService);

  ngOnInit(): void {
    this.interestsList = this.interestsService.getData();
  }
}
