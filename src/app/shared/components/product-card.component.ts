import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe } from '@angular/common';
import { Product } from '../models/product.model';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, TitleCasePipe, CurrencyPipe, RevealDirective],
  template: `
    <div class="product-card" appReveal>
      <div class="product-card-image">
        <a [routerLink]="['/product', product.slug]">
          <img [src]="product.imagePrimary" [alt]="product.name" loading="lazy" class="img-primary" />
          <img [src]="product.imageSecondary" [alt]="product.name" class="img-secondary" loading="lazy" />
        </a>
        @if (product.badge) {
          <span class="product-card-badge" [class.product-card-badge--sale]="product.badge === 'sale'" [class.product-card-badge--new]="product.badge === 'new'">
            {{ product.badge }}
          </span>
        }
        <div class="product-card-quick">
          <a [routerLink]="['/product', product.slug]" class="btn btn--champagne">
            <span>View Piece</span>
          </a>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">{{ product.category | titlecase }}</div>
        <h3 class="product-card-name">
          <a [routerLink]="['/product', product.slug]">{{ product.name }}</a>
        </h3>
        <div class="product-card-price">
          <span class="sale-price">{{ product.price | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
          @if (product.compareAtPrice) {
            <span class="compare">{{ product.compareAtPrice | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
          }
        </div>
        <div class="product-card-sizes">
          @for (size of product.sizes.slice(0, 6); track size) {
            <span class="size-pill">{{ size }}</span>
          }
        </div>
      </div>
    </div>
  `,
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}
