import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-faq',
  imports: [RevealDirective],
  template: `
    <div class="policy-page" appReveal>
      <h1>Frequently Asked Questions</h1>
      <p class="last-updated">Last updated: January 2025</p>

      <h2>Shopping &amp; Products</h2>
      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Do you ship internationally?</h2>
      <p>We offer shipping within Canada and can arrange international shipping for select items. Contact us for details.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Can I try on items before buying?</h2>
      <p>Yes! We encourage you to visit our boutique to try on any piece. We also offer personal styling sessions to help you find the perfect fit.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Do you offer gift cards?</h2>
      <p>Yes, we offer gift cards in any amount. Visit us in-store or contact us to purchase one.</p>

      <h2>Services</h2>
      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">How much do alterations cost?</h2>
      <p>Basic alterations start at $30. Complex alterations vary by garment. All purchases include complimentary basic alterations.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">How long do alterations take?</h2>
      <p>Simple alterations take 3-5 business days. Complex work may take 7-10 business days. Rush service available for an additional fee.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Do I need an appointment for styling?</h2>
      <p>While walk-ins are welcome, we recommend booking an appointment to ensure dedicated one-on-one attention from our stylists.</p>

      <h2>Store Information</h2>
      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Where are you located?</h2>
      <p>We're located at Unit #40, Capilano Mall, 935 Marine Drive, North Vancouver, BC V7P 1S3.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">What are your hours?</h2>
      <p>We're open daily from 10:00 AM to 6:00 PM.</p>

      <h2 style="font-size: 16px; font-weight: 600; margin-top: 20px">Is parking available?</h2>
      <p>Yes, Capilano Mall offers free parking for all visitors.</p>

      <h2>Still Have Questions?</h2>
      <p>
        Contact us at <a href="mailto:alreyboutique@gmail.com" style="color: var(--wine)">alreyboutique@gmail.com</a>
        or call <a href="tel:6047236919" style="color: var(--wine)">604-723-6919</a>.
      </p>
    </div>
  `,
})
export class FaqComponent {}
