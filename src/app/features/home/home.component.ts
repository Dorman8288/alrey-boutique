import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../shared/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card.component';
import { Collection, Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCardComponent],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" style="background-image: url('https://picsum.photos/seed/alrey-hero/1920/1080')"></div>
      <div class="hero-content">
        <div class="hero-eyebrow reveal">North Vancouver &middot; Est. with Elegance</div>
        <h1 class="hero-title reveal reveal-delay-1">Alrey Boutique</h1>
        <p class="hero-sub reveal reveal-delay-2">
          Curated evening dresses, formal gowns and occasion wear for the woman who arrives and owns the room.
        </p>
        <a routerLink="/shop" class="btn reveal reveal-delay-3">Shop the Collection</a>
      </div>
    </section>

    <!-- Collections -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 48px">
          <div class="eyebrow">Curated For You</div>
          <h2 class="section-title">Shop by Collection</h2>
        </div>
        <div class="collection-grid">
          @for (col of collections; track col.slug) {
            <a [routerLink]="['/shop', col.category]" class="collection-tile">
              <img [src]="col.image" [alt]="col.name" loading="lazy" />
              <div class="collection-tile-overlay"></div>
              <div class="collection-tile-content">
                <h3 class="collection-tile-title">{{ col.name }}</h3>
                <p class="collection-tile-tagline">{{ col.tagline }}</p>
                <span class="link-arrow" style="color: #fff; border-color: #fff">Explore</span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" style="background: var(--off-white)">
      <div class="container">
        <div class="text-center" style="margin-bottom: 48px">
          <div class="eyebrow">New Season</div>
          <h2 class="section-title">Featured Pieces</h2>
          <p class="section-subtitle">Hand-selected occasion wear, ready for your next event</p>
        </div>
        <div class="product-grid">
          @for (product of featuredProducts; track product.slug) {
            <app-product-card [product]="product" />
          }
        </div>
        <div style="text-align: center; margin-top: 48px">
          <a routerLink="/shop" class="btn btn--outline">View All Products</a>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 48px">
          <div class="eyebrow">Our Services</div>
          <h2 class="section-title">Styling &amp; Alterations</h2>
          <p class="section-subtitle">From first fitting to final stitch, we make every piece yours</p>
        </div>
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">&#10024;</div>
            <h3 class="service-title">Personal Styling</h3>
            <p class="service-desc">One-on-one sessions with our stylists to find the perfect look for your event, body type and personal style.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
          <div class="service-card">
            <div class="service-icon">&#10052;</div>
            <h3 class="service-title">Alterations</h3>
            <p class="service-desc">Expert alterations to ensure your garment fits flawlessly — hems, waists, straps and more.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
          <div class="service-card">
            <div class="service-icon">&#127912;</div>
            <h3 class="service-title">Bridal &amp; Formal</h3>
            <p class="service-desc">Specialized fittings and consultations for bridal parties, proms, galas and other formal occasions.</p>
            <a routerLink="/services" class="link-arrow">Learn More</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section" style="background: var(--light-gray)">
      <div class="container">
        <div class="text-center" style="margin-bottom: 48px">
          <div class="eyebrow">Client Love</div>
          <h2 class="section-title">What Our Clients Say</h2>
        </div>
        <div class="testimonial-grid">
          <div class="testimonial-card">
            <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="testimonial-text">"Alrey Boutique made me feel like royalty on my wedding day. The attention to detail and personalized service was extraordinary."</p>
            <div class="testimonial-author">Sarah M.</div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="testimonial-text">"The styling session was incredible — they understood my vision perfectly and found me a gown that made me cry (happy tears!)."</p>
            <div class="testimonial-author">Jessica L.</div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="testimonial-text">"Quick alterations and beautiful quality. I always feel confident knowing my outfit was perfected by their team."</p>
            <div class="testimonial-author">Michelle R.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Instagram -->
    <section class="section">
      <div class="container">
        <div class="text-center" style="margin-bottom: 32px">
          <div class="eyebrow">@alreyboutique</div>
          <h2 class="section-title">Follow Our Journey</h2>
        </div>
        <div class="instagram-grid">
          @for (i of instagramImages; track i) {
            <a href="https://instagram.com/alreyboutique" target="_blank" rel="noopener" class="instagram-item">
              <img [src]="'https://picsum.photos/seed/alrey-ig-' + i + '/400/400'" [alt]="'Instagram ' + i" loading="lazy" />
            </a>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-band">
      <h2 class="cta-band-title">Book Your Styling Session</h2>
      <p class="cta-band-text">Let our experts help you find the perfect piece for your special occasion</p>
      <a routerLink="/contact" class="btn btn--gold">Schedule Appointment</a>
    </section>
  `,
})
export class HomeComponent {
  collections: Collection[] = [];
  featuredProducts: Product[] = [];
  instagramImages = Array.from({ length: 6 }, (_, i) => i + 1);

  constructor(private productsService: ProductsService) {
    this.collections = this.productsService.getCollections();
    this.featuredProducts = this.productsService.getFeatured(8);
  }
}
