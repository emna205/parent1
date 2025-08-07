import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const slideInAnimation =
  trigger('routeAnimations', [
    transition('* <=> *', [
      style({ position: 'relative' }),
      query(':enter, :leave', [
        style({
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%'
        })
      ]),
      group([
        query(':leave', [
          animate('0.3s ease-out', style({ opacity: 0 }))
        ]),
        query(':enter', [
          style({ opacity: 0 }),
          animate('0.3s ease-in', style({ opacity: 1 }))
        ])
      ])
    ])
  ]);