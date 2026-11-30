import { Component, signal, OnInit, OnDestroy } from '@angular/core';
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

@Component({
  selector: 'app-christmas-countdown',
  template: `
    <div class="bg-pine-700 text-cream-100 text-xs sm:text-sm text-center py-1.5 px-4" role="status">
      @if (days >= 0) {
        Faltan <span class="font-bold text-cream-50">{{ days }}</span>
        d&iacute;a{{ days !== 1 ? 's' : '' }} para Navidad &mdash;
        <span class="italic text-beige-200">reg&aacute;late una mirada hermosa</span>
      } @else {
        &iexcl;Feliz Navidad de parte de Cat Lashes!
      }
    </div>
  `,
})
export class ChristmasCountdown implements OnInit, OnDestroy {
  days = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  ngOnInit() {
    this.update();
    this.timer = setInterval(() => this.update(), 60_000);
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  private update() {
    const now = new Date();
    const year = now.getFullYear();
    const christmas = new Date(year, 11, 25, 23, 59, 59);
    const target = now > christmas ? new Date(year + 1, 11, 25, 23, 59, 59) : christmas;
    this.days = Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
    if (now.getMonth() === 11 && now.getDate() === 25) this.days = 0;
  }
}
