import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter-page.component.html',
  styleUrl: `./counter-page.component.css`,
})
export class CounterPageComponent {
  coutertSignal = signal(10);
  counter = 0;

  increaseBy(value: number) {
    this.counter += value;
    this.coutertSignal.update((current) => current + value);
  }

  decreaseBy(value: number) {
    this.counter -= value;
    this.coutertSignal.update((current) => current - value);
  }

  reset() {
    this.counter = 0;
    this.coutertSignal.set(10);
  }
}
