import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
    <section class="about-hero">
      <div class="about-hero-img" style="background-image: url('https://picsum.photos/seed/alrey-store/900/1200')"></div>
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
          <a routerLink="/shop" class="btn">Explore Collection</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 48px">
          <div class="eyebrow">Why Choose Us</div>
          <h2 class="section-title">The Alrey Experience</h2>
        </div>
        <div class="about-values">
          <div class="about-value">
            <div class="about-value-icon">&#10024;</div>
            <h3>Curated Quality</h3>
            <p>Every piece in our collection is hand-selected for exceptional quality, fit and timeless elegance.</p>
          </div>
          <div class="about-value">
            <div class="about-value-icon">&#128172;</div>
            <h3>Personal Service</h3>
            <p>Our experienced stylists provide personalized attention to help you find your perfect look.</p>
          </div>
          <div class="about-value">
            <div class="about-value-icon">&#10052;</div>
            <h3>Expert Alterations</h3>
            <p>Professional alterations ensure every garment fits you flawlessly for your special occasion.</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {}
