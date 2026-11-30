import { Component } from '@angular/core';
import { IconSnowflake } from './holiday.component';

interface SnowflakeConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}

@Component({
  selector: 'app-snow-fall',
  imports: [IconSnowflake],
  template: `
    <div class="snow-container" aria-hidden="true">
      @for (f of flakes; track $index) {
        <app-icon-snowflake
          class="snowflake"
          [style.left]="f.left"
          [style.width.px]="f.size"
          [style.height.px]="f.size"
          [style.animation-duration]="f.duration"
          [style.animation-delay]="f.delay"
          [style.--snow-drift]="f.drift"
          [style.--snow-opacity]="f.opacity"
        />
      }
    </div>
  `,
})
export class SnowFall {
  flakes: SnowflakeConfig[] = Array.from({ length: 30 }, (_, i) => ({
    left: `${(i * 100) / 30 + Math.random() * 3}%`,
    size: 8 + Math.random() * 14,
    duration: `${7 + Math.random() * 9}s`,
    delay: `${-Math.random() * 16}s`,
    drift: `${(Math.random() - 0.5) * 60}px`,
    opacity: 0.4 + Math.random() * 0.5,
  }));
}

@Component({
  selector: 'app-light-string',
  template: `
    <div class="light-string" aria-hidden="true">
      <div class="wire"></div>
      @for (bulb of bulbs; track $index) {
        <div class="bulb" [style]="bulb"></div>
      }
    </div>
  `,
})
export class LightString {
  bulbs = Array.from({ length: 28 }, (_, i) => ({
    'background-color': ['#8b2f28', '#a8bf9e', '#d4a017', '#8b2f28'][i % 4],
    'animation-delay': `${(i % 7) * 0.22}s`,
    'margin-top': `${Math.abs(14 * Math.sin((i / 27) * Math.PI))}px`,
  }));
}
