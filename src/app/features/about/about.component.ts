import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="about-hero">
      <div class="about-hero-img" style="background-image: url('/assets/pages/alrey-store-v2.svg')"></div>
      <div class="about-hero-content">
        <div class="about-hero-text">
          <div class="eyebrow">Our Story</div>
          <h1>About Alrey Boutique</h1>
          <p>
            Founded in the heart of North Vancouver's Capilano Mall, Alrey Boutique has been dressing women for life's
            most memorable occasions for over a decade. We believe every woman deserves to feel confident and beautiful
            in her own skin.
          </p>
          <p>
            Our curated collection features carefully selected pieces from around the world — elegant gowns, sophisticated
            separates and timeless classics that transcend trends. Each item is chosen for its quality, fit and ability to
            make you feel extraordinary.
          </p>
          <a routerLink="/shop" class="btn"><span>Explore Collection</span></a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0; padding-bottom: 0">
      <div class="about-values">
        <div class="about-value" appReveal>
          <span class="about-value-num">I.</span>
          <h3>Curated Quality</h3>
          <p>Every piece in our collection is hand-selected for exceptional quality, fit and timeless elegance.</p>
        </div>
        <div class="about-value" appReveal [appRevealDelay]="120">
          <span class="about-value-num">II.</span>
          <h3>Personal Service</h3>
          <p>Our experienced stylists provide personalized attention to help you find your perfect look.</p>
        </div>
        <div class="about-value" appReveal [appRevealDelay]="240">
          <span class="about-value-num">III.</span>
          <h3>Expert Alterations</h3>
          <p>Professional alterations ensure every garment fits you flawlessly for your special occasion.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 820px; text-align: center" appReveal>
        <div class="eyebrow eyebrow--center">Visit Us</div>
        <h2 class="section-title">In the Heart of Capilano Mall</h2>
        <p class="section-subtitle" style="margin: 0 auto 40px">
          Find us on the main floor of Capilano Mall, North Vancouver — just steps from the food court and parking.
          Walk-ins welcome, appointments preferred for styling sessions.
        </p>
        <a routerLink="/contact" class="btn btn--outline"><span>Get in Touch</span></a>
      </div>
    </section>
  `,
})
export class AboutComponent {}
