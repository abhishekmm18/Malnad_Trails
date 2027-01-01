import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-food-card',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="food-card">
      <a class="photo" routerLink="/malnad-menu" aria-label="Explore Authentic Malnad Food">
        <img src="media/malnad-food/title-card.jpg" alt="Malnad food" loading="lazy" />
      </a>
      <div class="copy">
        <p class="location">Local flavours</p>
        <h3>Authentic Malnad Food</h3>
        <p>Arrange local meals for your trip.</p>
        <ul class="food-highlights">
          <li>Vegetarian and non-vegetarian options</li>
          <li>Order in advance for timely delivery</li>
          <li>Same day orders may take longer to prepare and deliver</li>
          <li>Confirm availability and the final bill with our team</li>
          <li>25% advance payment to confirm your order</li>
        </ul>
        <a class="button button-earth" routerLink="/malnad-menu">Explore Malnad menu <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `,
  styles: [`
    :host { display: contents; }
    .food-card { border: 1px solid #183c3026; border-radius: 18px; overflow: hidden; background: white; }
    .photo { display: block; aspect-ratio: 1.7; overflow: hidden; background: var(--forest); }
    img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .copy { padding: clamp(18px, 2vw, 28px); display: grid; gap: 10px; }
    .location { color: #78572f; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    h3 { font: 600 clamp(26px, 2.4vw, 38px)/1.12 var(--display-font); color: var(--forest); letter-spacing: -.04em; }
    .copy p:not(.location) { color: var(--muted); line-height: 1.5; }
    .food-highlights { margin: 0; padding-left: 20px; color: var(--muted); font-size: 14px; line-height: 1.5; list-style: disc; }
    .food-highlights li + li { margin-top: 4px; }
    .button { justify-self: start; margin-top: 4px; }
    @media (max-width: 600px) {
      :host { display: block; flex: 0 0 86%; min-width: 0; scroll-snap-align: start; }
      .button { width: 100%; }
    }
  `],
})
export class FoodCard {}