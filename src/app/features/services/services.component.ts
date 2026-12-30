import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-services',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="services-hero">
      <div class="services-hero-inner">
        <div class="services-hero-eyebrow">What We Do</div>
        <h1 class="services-hero-title">Our Services</h1>
        <p class="services-hero-sub">Styling, alterations and personal shopping for every occasion</p>
      </div>
    </section>

    <section class="services-list">
      <div class="service-block">
        <div class="service-block-img" appReveal>
          <img src="/assets/pages/alrey-styling-v2.svg" alt="Personal Styling" loading="lazy" />
        </div>
        <div class="service-block-content" appReveal [appRevealDelay]="120">
          <div class="eyebrow">01 — Private Sessions</div>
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
          <a routerLink="/contact" class="btn"><span>Book Styling Session</span></a>
        </div>
      </div>

      <div class="service-block">
        <div class="service-block-img" appReveal>
          <img src="/assets/pages/alrey-alterations-v2.svg" alt="Alterations" loading="lazy" />
        </div>
        <div class="service-block-content" appReveal [appRevealDelay]="120">
          <div class="eyebrow">02 — Perfect Fit</div>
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
          <a routerLink="/contact" class="btn"><span>Book Alteration</span></a>
        </div>
      </div>

      <div class="service-block">
        <div class="service-block-img" appReveal>
          <img src="/assets/pages/alrey-bridal-v2.svg" alt="Bridal & Formal" loading="lazy" />
        </div>
        <div class="service-block-content" appReveal [appRevealDelay]="120">
          <div class="eyebrow">03 — Wedding Party</div>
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
          <a routerLink="/contact" class="btn"><span>Inquire About Bridal</span></a>
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent {}
