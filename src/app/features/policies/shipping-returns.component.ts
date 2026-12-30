import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-shipping-returns',
  imports: [RevealDirective],
  template: `
    <div class="policy-page" appReveal>
      <h1>Shipping &amp; Returns</h1>
      <p class="last-updated">Last updated: January 2025</p>

      <h2>Shipping Policy</h2>
      <p>
        We currently offer local delivery within the Greater Vancouver area and Canada-wide shipping for select items.
        All orders are carefully packaged to ensure your pieces arrive in pristine condition.
      </p>
      <ul>
        <li><strong>Local Delivery:</strong> Free within 10km of our North Vancouver boutique (3-5 business days)</li>
        <li><strong>Canada-wide:</strong> $15-25 depending on weight and location (5-10 business days)</li>
        <li><strong>International:</strong> Contact us for custom shipping quotes</li>
      </ul>

      <h2>Returns &amp; Exchanges</h2>
      <p>
        We want you to love your purchase. If you're not completely satisfied, we offer hassle-free returns within
        14 days of purchase.
      </p>
      <ul>
        <li>Items must be unworn, unaltered and in original packaging</li>
        <li>Return shipping is the responsibility of the customer</li>
        <li>Refunds processed within 5-7 business days of receiving return</li>
        <li>Exchanges available for size or color in same style</li>
      </ul>

      <h2>Alterations</h2>
      <p>
        All garments purchased from Alrey Boutique include complimentary basic alterations (hem adjustments,
        strap shortening). Complex alterations may incur additional fees.
      </p>

      <h2>Need Help?</h2>
      <p>
        Questions about shipping or returns? Contact us at
        <a href="mailto:alreyboutique@gmail.com" style="color: var(--wine)">alreyboutique@gmail.com</a>
        or call <a href="tel:6047236919" style="color: var(--wine)">604-723-6919</a>.
      </p>
    </div>
  `,
})
export class ShippingReturnsComponent {}
