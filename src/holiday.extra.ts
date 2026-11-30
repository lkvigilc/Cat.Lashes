import { Component } from '@angular/core';
import { IconWreath } from './holiday.component';

@Component({
  selector: 'app-wreath-badge',
  imports: [IconWreath],
  template: `
    <div class="fixed bottom-6 right-6 z-50 animate-float" aria-hidden="true">
      <div class="relative">
        <app-icon-wreath class="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg" />
        <span class="absolute inset-0 flex items-center justify-center font-display text-[10px] sm:text-xs
                     text-terracota-300 font-semibold tracking-wide pt-1">Feliz
          Navidad</span>
      </div>
    </div>
  `,
})
export class WreathBadge {}
