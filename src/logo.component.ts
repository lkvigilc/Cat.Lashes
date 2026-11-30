import { Component, Input } from '@angular/core';
import { IconWreath } from './holiday.component';

@Component({
  selector: 'app-logo',
  imports: [IconWreath],
  template: `
    <span class="relative inline-block">
      <img
        src="assets/logo_cat_lashes.jpeg"
        alt="Cat Lashes"
        [attr.width]="size"
        [attr.height]="size"
        class="inline-block rounded-full object-cover"
      />
      <app-icon-wreath class="absolute -bottom-1 -right-2 w-[70%] h-[70%] drop-shadow-md" aria-hidden="true" />
    </span>
  `,
})
export class Logo {
  @Input() size: number = 48;
}
