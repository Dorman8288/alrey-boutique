import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  template: `
    <section class="services-hero">
      <h1 class="services-hero-title">Our Services</h1>
      <p class="services-hero-sub">Styling, alterations and personal shopping for every occasion</p>
    </section>

    <section class="services-list">
      <div class="service-block">
        <div class="service-block-img">
          <img src="https://picsum.photos/seed/alrey-styling/800/600" alt="Personal Styling" loading="lazy" />
        </div>
        <div class="service-block-content">
          <h3>Personal Styling Session</h3>
          <p>
            Our expert stylists will guide you through our curated collection to find pieces that match your body type,
            personal style and the occasion. Perfect for weddings, galas, proms or any special event.
          </p>
          <div class="service-features">
            <div class="service-feature">One-on-one private consultation</div>
            <div class="service-feature">Outfit recommendations for your body type</div>
            <div class="service-feature">Accessory pairing and styling tips</div>
            <div class="service-feature">Complimentary refreshments</div>
          </div>
          <a routerLink="/contact" class="btn">Book Styling Session</a>
        </div>
      </div>

      <div class="service-block">
        <div class="service-block-img">
          <img src="https://picsum.photos/seed/alrey-alterations/800/600" alt="Alterations" loading="lazy" />
        </div>
        <div class="service-block-content">
          <h3>Professional Alterations</h3>
          <p>
            Our skilled seamstresses ensure every garment fits you perfectly. From simple hems to complex restructuring,
            we handle all types of alterations with precision and care.
          </p>
          <div class="service-features">
            <div class="service-feature">Same-week service available</div>
            <div class="service-feature">All garment types accepted</div>
            <div class="service-feature">Bridal and formal wear specialists</div>
            <div class="service-feature">Quality guarantee on all work</div>
          </div>
          <a routerLink="/contact" class="btn">Book Alteration</a>
        </div>
      </div>

      <div class="service-block">
        <div class="service-block-img">
          <img src="https://picsum.photos/seed/alrey-bridal/800/600" alt="Bridal & Formal" loading="lazy" />
        </div>
        <div class="service-block-content">
          <h3>Bridal &amp; Formal Wear</h3>
          <p>
            Specialized services for brides, bridesmaids and wedding parties. We offer private fittings, custom consultations
            and expert alterations for your most important day.
          </p>
          <div class="service-features">
            <div class="service-feature">Private bridal suite available</div>
            <div class="service-feature">Group booking discounts</div>
            <div class="service-feature">Emergency alteration service</div>
            <div class="service-feature">Preservation and boxing</div>
          </div>
          <a routerLink="/contact" class="btn">Inquire About Bridal</a>
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent {}
