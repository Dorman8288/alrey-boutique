import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-size-guide',
  imports: [RevealDirective],
  template: `
    <div class="policy-page" appReveal>
      <h1>Size Guide</h1>
      <p class="last-updated">Last updated: January 2025</p>

      <h2>How to Measure</h2>
      <p>To find your perfect fit, take the following measurements:</p>
      <ul>
        <li><strong>Bust:</strong> Measure around the fullest part of your bust</li>
        <li><strong>Waist:</strong> Measure around your natural waistline</li>
        <li><strong>Hips:</strong> Measure around the fullest part of your hips</li>
        <li><strong>Length:</strong> Measure from shoulder to desired hem length</li>
      </ul>

      <h2>Size Chart</h2>
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px">
        <thead>
          <tr style="border-bottom: 2px solid var(--black)">
            <th style="padding: 12px; text-align: left">Size</th>
            <th style="padding: 12px; text-align: left">Bust (in)</th>
            <th style="padding: 12px; text-align: left">Waist (in)</th>
            <th style="padding: 12px; text-align: left">Hips (in)</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom: 1px solid var(--border)"><td style="padding: 12px">XS</td><td style="padding: 12px">32-33</td><td style="padding: 12px">24-25</td><td style="padding: 12px">34-35</td></tr>
          <tr style="border-bottom: 1px solid var(--border)"><td style="padding: 12px">S</td><td style="padding: 12px">34-35</td><td style="padding: 12px">26-27</td><td style="padding: 12px">36-37</td></tr>
          <tr style="border-bottom: 1px solid var(--border)"><td style="padding: 12px">M</td><td style="padding: 12px">36-37</td><td style="padding: 12px">28-29</td><td style="padding: 12px">38-39</td></tr>
          <tr style="border-bottom: 1px solid var(--border)"><td style="padding: 12px">L</td><td style="padding: 12px">38-40</td><td style="padding: 12px">30-32</td><td style="padding: 12px">40-42</td></tr>
          <tr style="border-bottom: 1px solid var(--border)"><td style="padding: 12px">XL</td><td style="padding: 12px">41-43</td><td style="padding: 12px">33-35</td><td style="padding: 12px">43-45</td></tr>
          <tr><td style="padding: 12px">XXL</td><td style="padding: 12px">44-46</td><td style="padding: 12px">36-38</td><td style="padding: 12px">46-48</td></tr>
        </tbody>
      </table>

      <h2>Between Sizes?</h2>
      <p>
        If you're between sizes, we recommend sizing up for a more comfortable fit, especially for structured garments.
        Our stylists can also help you determine the best size during a personal consultation.
      </p>

      <h2>Need Help?</h2>
      <p>
        Not sure of your size? Visit us for a complimentary fitting or contact us at
        <a href="mailto:alreyboutique@gmail.com" style="color: var(--wine)">alreyboutique@gmail.com</a>.
      </p>
    </div>
  `,
})
export class SizeGuideComponent {}
