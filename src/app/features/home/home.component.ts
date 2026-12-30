import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../shared/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ParallaxDirective } from '../../shared/directives/parallax.directive';
import { Collection, Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCardComponent, RevealDirective, ParallaxDirective],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" appParallax style="background-image: url('/assets/pages/hero.svg')"></div>
      <div class="hero-content">
        <div class="hero-eyebrow hero-anim hero-anim-delay-1">North Vancouver · Est. with Elegance</div>
        <h1 class="hero-title hero-anim hero-anim-delay-2">Alrey Boutique</h1>
        <p class="hero-sub hero-anim hero-anim-delay-3">
          Evening dresses, formal gowns and occasion wear — curated for the woman who arrives and owns the room.
        </p>
        <div class="hero-actions hero-anim hero-anim-delay-3">
          <a routerLink="/shop" class="btn"><span>Shop the Collection</span></a>
          <a routerLink="/contact" class="btn btn--outline" style="border-color: rgba(242,237,227,0.4); color: var(--bone)"><span>Book a Styling Session</span></a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="hero-scroll-line"></div>
      </div>
    </section>

    <!-- Marquee -->
    <div class="marquee">
      <div class="marquee-track">
        @for (item of marqueeItems; track item; let i = $index) {
          <span class="marquee-item">{{ item }}</span>
        }
        @for (item of marqueeItems; track item; let i = $index) {
          <span class="marquee-item">{{ item }}</span>
        }
      </div>
    </div>

    <!-- Collections -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 72px" appReveal>
          <div class="eyebrow eyebrow--center">Curated For You</div>
          <h2 class="section-title">Shop by Collection</h2>
          <p class="section-subtitle">Three distinct wardrobes, each assembled with intention</p>
        </div>
        <div class="collection-grid">
          @for (col of collections; track col.slug; let i = $index) {
            <a [routerLink]="['/shop', col.category]" class="collection-tile" appReveal [appRevealDelay]="i * 120">
              <img [src]="col.image" [alt]="col.name" loading="lazy" />
              <div class="collection-tile-content">
                <div class="collection-tile-meta">Collection {{ i + 1 }}</div>
                <h3 class="collection-tile-title">{{ col.name }}</h3>
                <p class="collection-tile-tagline">{{ col.tagline }}</p>
                <span class="link-arrow" style="color: var(--bone)">Explore</span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" style="background: var(--bone); padding-top: 120px; padding-bottom: 120px">
      <div class="container">
        <div class="text-center" style="margin-bottom: 72px" appReveal>
          <div class="eyebrow eyebrow--center">New Season</div>
          <h2 class="section-title">Featured Pieces</h2>
          <p class="section-subtitle">Hand-selected occasion wear, ready for your next event</p>
        </div>
        <div class="product-grid">
          @for (product of featuredProducts; track product.slug) {
            <app-product-card [product]="product" />
          }
        </div>
        <div style="text-align: center; margin-top: 72px" appReveal>
          <a routerLink="/shop" class="btn btn--outline"><span>View All Products</span></a>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 72px" appReveal>
          <div class="eyebrow eyebrow--center">Our Services</div>
          <h2 class="section-title">Styling &amp; Alterations</h2>
          <p class="section-subtitle">From first fitting to final stitch, we make every piece yours</p>
        </div>
        <div class="services-grid">
          <div class="service-card" appReveal>
            <span class="service-num">01</span>
            <h3 class="service-title">Personal Styling</h3>
            <p class="service-desc">One-on-one sessions with our stylists to find the perfect look for your event, body type and personal style.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
          <div class="service-card" appReveal [appRevealDelay]="120">
            <span class="service-num">02</span>
            <h3 class="service-title">Alterations</h3>
            <p class="service-desc">Expert alterations to ensure your garment fits flawlessly — hems, waists, straps and more.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
          <div class="service-card" appReveal [appRevealDelay]="240">
            <span class="service-num">03</span>
            <h3 class="service-title">Bridal &amp; Formal</h3>
            <p class="service-desc">Specialized fittings and consultations for bridal parties, proms, galas and other formal occasions.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section" style="background: var(--ink); padding-top: 120px; padding-bottom: 120px">
      <div class="container">
        <div class="text-center" style="margin-bottom: 72px" appReveal>
          <div class="eyebrow eyebrow--center" style="color: var(--champagne)">Client Love</div>
          <h2 class="section-title" style="color: var(--bone)">What Our Clients Say</h2>
        </div>
        <div class="testimonial-grid">
          <div class="testimonial-card" appReveal>
            <div class="testimonial-stars">★★★★★</div>
            <p class="testimonial-text">"Alrey Boutique made me feel like royalty on my wedding day. The attention to detail and personalized service was extraordinary."</p>
            <div class="testimonial-author">Sarah M.</div>
          </div>
          <div class="testimonial-card" appReveal [appRevealDelay]="120">
            <div class="testimonial-stars">★★★★★</div>
            <p class="testimonial-text">"The styling session was incredible — they understood my vision perfectly and found me a gown that made me cry (happy tears!)."</p>
            <div class="testimonial-author">Jessica L.</div>
          </div>
          <div class="testimonial-card" appReveal [appRevealDelay]="240">
            <div class="testimonial-stars">★★★★★</div>
            <p class="testimonial-text">"Quick alterations and beautiful quality. I always feel confident knowing my outfit was perfected by their team."</p>
            <div class="testimonial-author">Michelle R.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Instagram -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 56px" appReveal>
          <div class="eyebrow eyebrow--center">@alreyboutique</div>
          <h2 class="section-title">Follow Our Journey</h2>
        </div>
        <div class="instagram-grid">
          @for (i of instagramImages; track i; let idx = $index) {
            <a href="https://instagram.com/alreyboutique" target="_blank" rel="noopener" class="instagram-item" appReveal [appRevealDelay]="(idx % 6) * 60">
              <img [src]="'/assets/pages/instagram-' + (i+1) + '.svg'" [alt]="'Instagram ' + i" loading="lazy" />
            </a>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-band">
      <div class="cta-band-inner" appReveal>
        <div class="cta-band-eyebrow">Private Consultations</div>
        <h2 class="cta-band-title">Book Your Styling Session</h2>
        <p class="cta-band-text">Let our experts help you find the perfect piece for your special occasion. Walk-ins welcome, appointments preferred.</p>
        <a routerLink="/contact" class="btn btn--champagne"><span>Schedule Appointment</span></a>
      </div>
    </section>
  `,
})
export class HomeComponent {
  collections: Collection[] = [];
  featuredProducts: Product[] = [];
  instagramImages = Array.from({ length: 6 }, (_, i) => i + 1);

  marqueeItems = [
    'Evening Gowns',
    'Cocktail Dresses',
    'Two-Piece Sets',
    'Bridal & Formal',
    'Personal Styling',
    'Expert Alterations',
    'North Vancouver',
  ];

  constructor(private productsService: ProductsService) {
    this.collections = this.productsService.getCollections();
    this.featuredProducts = this.productsService.getFeatured(8);
  }
}
