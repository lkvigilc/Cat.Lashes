import { Component, Input, signal, OnInit, OnDestroy } from '@angular/core';
import { IconWreath } from './holiday.component';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  isChristmas: boolean;
}

@Component({
  selector: 'app-christmas-countdown',
  template: `
    @if (large) {
      <div class="bg-pine-700/95 rounded-[3rem] shadow-xl px-6 sm:px-10 py-6 text-center" role="timer">
        @if (!parts().isChristmas) {
          <p class="text-beige-200 text-sm sm:text-base uppercase tracking-widest mb-4">
            Faltan para Navidad
          </p>
          <div class="flex items-center justify-center gap-3 sm:gap-5">
            <div class="flex flex-col items-center">
              <span class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream-50 flex items-center justify-center
                           font-display text-2xl sm:text-3xl font-semibold text-terracota-300">
                {{ parts().days }}
              </span>
              <span class="text-cream-100 text-xs sm:text-sm mt-2">d&iacute;as</span>
            </div>
            <div class="flex flex-col items-center">
              <span class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream-50 flex items-center justify-center
                           font-display text-2xl sm:text-3xl font-semibold text-terracota-300">
                {{ parts().hours }}
              </span>
              <span class="text-cream-100 text-xs sm:text-sm mt-2">horas</span>
            </div>
            <div class="flex flex-col items-center">
              <span class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream-50 flex items-center justify-center
                           font-display text-2xl sm:text-3xl font-semibold text-terracota-300">
                {{ parts().minutes }}
              </span>
              <span class="text-cream-100 text-xs sm:text-sm mt-2">min</span>
            </div>
          </div>
        } @else {
          <p class="font-display text-2xl sm:text-3xl text-cream-50">&iexcl;Feliz Navidad de parte de Cat Lashes!</p>
        }
      </div>
    } @else {
      <div class="bg-pine-700 text-cream-100 text-xs sm:text-sm text-center py-1.5 px-4" role="timer">
        @if (!parts().isChristmas) {
          Faltan <span class="font-bold text-cream-50">{{ parts().days }}</span>
          d&iacute;a{{ parts().days !== 1 ? 's' : '' }} para Navidad &mdash;
          <span class="italic text-beige-200">reg&aacute;late una mirada hermosa</span>
        } @else {
          &iexcl;Feliz Navidad de parte de Cat Lashes!
        }
      </div>
    }
  `,
})
export class ChristmasCountdown implements OnInit, OnDestroy {
  @Input() large = false;
  parts = signal<CountdownParts>({ days: 0, hours: 0, minutes: 0, isChristmas: false });
  private timer: ReturnType<typeof setInterval> | undefined;

  ngOnInit() {
    this.update();
    this.timer = setInterval(() => this.update(), 30_000);
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  private update() {
    const now = new Date();
    const year = now.getFullYear();
    const christmas = new Date(year, 11, 25, 23, 59, 59);
    const target = now > christmas ? new Date(year + 1, 11, 25, 23, 59, 59) : christmas;
    const isChristmas = now.getMonth() === 11 && now.getDate() === 25;
    const diff = Math.max(0, target.getTime() - now.getTime());
    this.parts.set({
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      isChristmas,
    });
  }
}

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
