import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {
  BookOpenCheck,
  CircleCheckBig,
  GraduationCap,
  MapPinHouse,
  Send,
  MailOpen,
  ContactRound,
  GitGraph,
  Headset,
  Phone,
  LucideAngularModule,
} from 'lucide-angular';

@NgModule({
  imports: [
    CommonModule,
    LucideAngularModule.pick({
      CircleCheckBig,
      GraduationCap,
      BookOpenCheck,
      MapPinHouse,
      Send,
      MailOpen,
      ContactRound,
      GitGraph,
      Headset,
      Phone,
    }),
  ],
  exports: [LucideAngularModule],
})
export class LucideIconModule {}
