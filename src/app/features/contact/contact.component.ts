import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: `
    <section class="contact-layout">
      <div class="contact-info">
        <div class="eyebrow">Get In Touch</div>
        <h2>Visit Our Boutique</h2>

        <div class="contact-item">
          <div class="contact-item-label">Address</div>
          <div class="contact-item-value">
            Unit #40, Capilano Mall<br />
            935 Marine Drive<br />
            North Vancouver, BC V7P 1S3
          </div>
        </div>

        <div class="contact-item">
          <div class="contact-item-label">Phone</div>
          <div class="contact-item-value">604-723-6919</div>
        </div>

        <div class="contact-item">
          <div class="contact-item-label">Email</div>
          <div class="contact-item-value">alreyboutique@gmail.com</div>
        </div>

        <div class="contact-item">
          <div class="contact-item-label">Hours</div>
          <div class="contact-item-value">Monday – Sunday: 10:00 AM – 6:00 PM</div>
        </div>

        <div class="contact-item">
          <div class="contact-item-label">Follow Us</div>
          <div class="contact-item-value">
            <a href="https://instagram.com/alreyboutique" target="_blank" rel="noopener" style="color: var(--wine)">@alreyboutique</a>
          </div>
        </div>
      </div>

      <div>
        <div class="eyebrow">Book Appointment</div>
        <h2 style="font-size: 24px; margin-bottom: 32px">Request a Styling Session</h2>
        <form class="contact-form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input type="text" id="name" name="name" [(ngModel)]="formData.name" placeholder="Your name" required />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" [(ngModel)]="formData.email" placeholder="your@email.com" required />
          </div>
          <div class="form-group">
            <label for="phone">Phone</label>
            <input type="tel" id="phone" name="phone" [(ngModel)]="formData.phone" placeholder="604-555-0123" />
          </div>
          <div class="form-group">
            <label for="service">Service Interest</label>
            <select id="service" name="service" [(ngModel)]="formData.service">
              <option value="">Select a service</option>
              <option value="styling">Personal Styling</option>
              <option value="alterations">Alterations</option>
              <option value="bridal">Bridal &amp; Formal</option>
              <option value="general">General Inquiry</option>
            </select>
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" [(ngModel)]="formData.message" placeholder="Tell us about your occasion or what you're looking for..."></textarea>
          </div>
          <button type="submit" class="btn">Send Request</button>
          @if (submitted) {
            <p style="color: var(--gold); font-size: 13px; margin-top: 12px">Thank you! We'll contact you within 24 hours to confirm your appointment.</p>
          }
        </form>
      </div>
    </section>
  `,
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  };
  submitted = false;

  onSubmit() {
    this.submitted = true;
    this.formData = { name: '', email: '', phone: '', service: '', message: '' };
  }
}
