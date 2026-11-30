import { Component } from '@angular/core';

@Component({
  selector: 'app-icon-pine',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="12,2 7,10 17,10" fill="var(--color-pine-400)" />
      <polygon points="12,6 5,16 19,16" fill="var(--color-pine-500)" />
      <polygon points="12,11 3,20 21,20" fill="var(--color-pine-600)" />
      <rect x="10.5" y="19" width="3" height="4" rx="0.5" fill="var(--color-coffee-400)" />
    </svg>
  `,
})
export class IconPine {}

@Component({
  selector: 'app-icon-candy',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 22V9a4 4 0 0 1 8 0v1" stroke="var(--color-cream-50)" stroke-width="4" stroke-linecap="round" />
      <path d="M8 22V9a4 4 0 0 1 8 0v1" stroke="var(--color-terracota-300)" stroke-width="4"
            stroke-linecap="round" stroke-dasharray="3.5 3.5" />
    </svg>
  `,
})
export class IconCandy {}

@Component({
  selector: 'app-icon-gift',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="1" fill="var(--color-terracota-300)" />
      <rect x="3" y="7" width="18" height="3.5" rx="0.8" fill="var(--color-terracota-400)" />
      <rect x="10.7" y="7" width="2.6" height="14" fill="var(--color-cream-100)" />
      <path d="M12 7C9 7 7.5 5.5 8.5 4c1.2-1.5 3 0.5 3.5 3z" fill="var(--color-cream-100)" />
      <path d="M12 7c3 0 4.5-1.5 3.5-3C14.3 2.5 12.5 4.5 12 7z" fill="var(--color-cream-100)" />
    </svg>
  `,
})
export class IconGift {}

@Component({
  selector: 'app-icon-snowman',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="16.5" r="6" fill="var(--color-cream-50)" stroke="var(--color-coffee-200)" stroke-width="0.8" />
      <circle cx="12" cy="7.5" r="4" fill="var(--color-cream-50)" stroke="var(--color-coffee-200)" stroke-width="0.8" />
      <rect x="9" y="1.5" width="6" height="2.6" rx="0.6" fill="var(--color-terracota-300)" />
      <rect x="10" y="3.8" width="4" height="1.4" fill="var(--color-terracota-400)" />
      <circle cx="10.6" cy="7" r="0.6" fill="var(--color-coffee-500)" />
      <circle cx="13.4" cy="7" r="0.6" fill="var(--color-coffee-500)" />
      <polygon points="12,8.4 15,9.2 12,10" fill="var(--color-terracota-300)" />
      <circle cx="12" cy="14" r="0.7" fill="var(--color-coffee-400)" />
      <circle cx="12" cy="17" r="0.7" fill="var(--color-coffee-400)" />
      <circle cx="12" cy="20" r="0.7" fill="var(--color-coffee-400)" />
    </svg>
  `,
})
export class IconSnowman {}

@Component({
  selector: 'app-icon-nutcracker',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="1.5" width="6" height="4" rx="0.6" fill="var(--color-terracota-300)" />
      <rect x="8.5" y="5" width="7" height="1.6" fill="var(--color-coffee-300)" />
      <rect x="9.4" y="6.6" width="5.2" height="4.4" rx="0.6" fill="var(--color-cream-100)" stroke="var(--color-coffee-200)" stroke-width="0.6" />
      <circle cx="10.9" cy="8.4" r="0.55" fill="var(--color-coffee-500)" />
      <circle cx="13.1" cy="8.4" r="0.55" fill="var(--color-coffee-500)" />
      <rect x="11.2" y="9.6" width="1.6" height="0.8" rx="0.3" fill="var(--color-terracota-300)" />
      <rect x="7.5" y="11" width="9" height="10.5" rx="1" fill="var(--color-pine-500)" />
      <rect x="7.5" y="14.5" width="9" height="1.4" fill="var(--color-terracota-300)" />
      <rect x="10.8" y="11" width="2.4" height="10.5" fill="var(--color-pine-600)" />
      <rect x="7" y="21" width="10" height="2" rx="0.5" fill="var(--color-coffee-400)" />
    </svg>
  `,
})
export class IconNutcracker {}

@Component({
  selector: 'app-icon-snowflake',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g stroke="var(--color-pine-300)" stroke-width="1.4" stroke-linecap="round">
        <path d="M12 2v20M4 7l16 10M20 7L4 17" />
        <path d="M12 5l-2-2m2 2l2-2M12 19l-2 2m2-2l2 2M6.5 8.5l-2.8-.4m2.8.4L6 5.8M17.5 15.5l2.8.4m-2.8-.4l.5 2.7M17.5 8.5l2.8-.4m-2.8.4l.5-2.7M6.5 15.5l-2.8.4m2.8-.4L6 18.2" />
      </g>
    </svg>
  `,
})
export class IconSnowflake {}

@Component({
  selector: 'app-holiday-band',
  imports: [IconPine, IconCandy, IconGift, IconSnowman, IconNutcracker, IconSnowflake],
  template: `
    <div class="flex items-center justify-center gap-4 sm:gap-6" aria-hidden="true">
      <ng-content />
      <app-icon-snowflake class="w-5 h-5 opacity-70" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-pine class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-candy class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-gift class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-snowman class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-nutcracker class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-pine class="w-6 h-6" />
      <span class="w-1 h-1 rounded-full bg-coffee-200/60"></span>
      <app-icon-snowflake class="w-5 h-5 opacity-70" />
    </div>
  `,
})
export class HolidayBand {}

@Component({
  selector: 'app-icon-wreath',
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="var(--color-pine-500)" stroke-width="3" />
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="var(--color-pine-400)" stroke-width="3"
              stroke-dasharray="4 5" stroke-linecap="round" />
      <circle cx="9" cy="6.5" r="1" fill="var(--color-terracota-300)" />
      <circle cx="15.5" cy="7.5" r="1" fill="var(--color-terracota-300)" />
      <circle cx="5.5" cy="13" r="1" fill="var(--color-terracota-300)" />
      <path d="M10 19.5l2-3 2 3-2 2z" fill="var(--color-terracota-300)" />
      <circle cx="12" cy="18.8" r="0.9" fill="var(--color-cream-100)" stroke="var(--color-terracota-400)" stroke-width="0.4" />
    </svg>
  `,
})
export class IconWreath {}

@Component({
  selector: 'app-icon-sleigh',
  template: `
    <svg viewBox="0 0 48 32" fill="none" aria-hidden="true">
      <!-- cuerpo curvo del trineo -->
      <path d="M4 24 h20 v-8 c0-2 1.5-3.5 3.5-3.5 H40 c3 0 5.5 2.5 5.5 5.5 0 4-3 7-7 7 H8"
            fill="var(--color-terracota-300)" stroke="var(--color-terracota-400)" stroke-width="1.2" />
      <!-- espiral decorativa del frente -->
      <path d="M40 24 c3 0 5-2 5-4.5" stroke="var(--color-terracota-400)" stroke-width="1.6" fill="none" stroke-linecap="round" />
      <!-- borde dorado superior -->
      <path d="M24 17 h19" stroke="#d4a017" stroke-width="1.4" stroke-linecap="round" />
      <!-- regalos -->
      <rect x="8" y="13" width="6" height="6" rx="0.6" fill="var(--color-pine-400)" />
      <rect x="8" y="15.2" width="6" height="1.2" fill="#d4a017" />
      <rect x="16" y="10" width="7" height="7.5" rx="0.6" fill="var(--color-terracota-400)" />
      <rect x="16" y="12.6" width="7" height="1.3" fill="#d4a017" />
      <rect x="18.6" y="10" width="1.6" height="7.5" fill="#d4a017" />
      <!-- lazo del regalo grande -->
      <circle cx="19.4" cy="9" r="1.4" fill="#d4a017" />
      <!-- patín del trineo -->
      <path d="M6 27 h34" stroke="var(--color-coffee-400)" stroke-width="2" stroke-linecap="round" />
      <path d="M38 27 c2.5 0 4.5-1.5 4.5-3" stroke="var(--color-coffee-400)" stroke-width="2" fill="none" stroke-linecap="round" />
      <rect x="10" y="23.5" width="2" height="3" fill="var(--color-coffee-400)" />
      <rect x="22" y="23.5" width="2" height="3" fill="var(--color-coffee-400)" />
      <rect x="32" y="23.5" width="2" height="3" fill="var(--color-coffee-400)" />
    </svg>
  `,
})
export class IconSleigh {}
