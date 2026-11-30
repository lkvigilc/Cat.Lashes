import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo',
  template: `
    <span class="relative inline-block">
      <img
        src="assets/logo_cat_lashes.jpeg"
        alt="Cat Lashes"
        [attr.width]="size"
        [attr.height]="size"
        class="inline-block rounded-full object-cover"
      />
      <svg viewBox="0 0 48 48" [attr.width]="size" [attr.height]="size" class="absolute inset-0" aria-hidden="true">
        <!-- gorro: cubierta -->
        <path d="M10 22 C10 12, 38 12, 38 22 L36 24 C30 19, 18 19, 12 24 Z"
              fill="var(--color-terracota-300)" stroke="var(--color-terracota-400)" stroke-width="1" />
        <!-- gorro: punta caída -->
        <path d="M36 16 C42 14, 44 20, 40 22 L36 19 Z" fill="var(--color-terracota-300)" />
        <!-- pompón -->
        <circle cx="41" cy="22.5" r="3.2" fill="var(--color-cream-50)" stroke="var(--color-coffee-200)" stroke-width="0.6" />
        <!-- banda -->
        <rect x="9.5" y="21" width="29" height="4.5" rx="2.2" fill="var(--color-cream-50)"
              stroke="var(--color-coffee-200)" stroke-width="0.6" />
      </svg>
    </span>
  `,
})
export class Logo {
  @Input() size: number = 48;
}
