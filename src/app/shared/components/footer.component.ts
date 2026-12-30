import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-logo">Alrey Boutique</div>
          <p class="footer-brand-desc">
            Curated occasion wear for the woman who arrives and owns the room. Located in Capilano Mall, North Vancouver.
          </p>
        </div>
        <div class="footer-col">
          <h4>Info</h4>
          <ul>
            <li><a routerLink="/about">About Us</a></li>
            <li><a routerLink="/services">Services</a></li>
            <li><a routerLink="/contact">Contact</a></li>
            <li><a routerLink="/shop">Shop All</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a routerLink="/policies/shipping-returns">Shipping &amp; Returns</a></li>
            <li><a routerLink="/policies/size-guide">Size Guide</a></li>
            <li><a routerLink="/policies/faq">FAQ</a></li>
            <li><a href="mailto:alreyboutique@gmail.com">Email Us</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Visit Us</h4>
          <ul>
            <li>Unit #40, Capilano Mall</li>
            <li>935 Marine Drive</li>
            <li>North Vancouver, BC V7P 1S3</li>
            <li>Daily 10am – 6pm</li>
            <li>604-723-6919</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; {{ year }} Alrey Boutique</span>
        <span>Elegant Occasion Wear · North Vancouver</span>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  year = new Date().getFullYear();
}
