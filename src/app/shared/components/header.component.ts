import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="header-inner">
        <nav class="header-nav">
          <a routerLink="/shop" routerLinkActive="active">Shop</a>
          <a routerLink="/services" routerLinkActive="active">Services</a>
          <a routerLink="/about" routerLinkActive="active">About</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
        </nav>
        <a routerLink="/" class="header-logo">Alrey Boutique</a>
        <div class="header-actions">
          <a routerLink="/contact" class="header-icon-btn">Book Appointment</a>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {}
