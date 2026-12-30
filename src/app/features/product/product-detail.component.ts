import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../shared/services/products.service';
import { Product } from '../../shared/models/product.model';
import { TitleCasePipe, CurrencyPipe } from '@angular/common';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, TitleCasePipe, CurrencyPipe, RevealDirective],
  template: `
    @if (product(); as p) {
      <div class="product-detail">
        <div class="product-gallery" appReveal>
          <div class="product-gallery-main">
            <img [src]="selectedImage()" [alt]="p.name" />
          </div>
          <div class="product-gallery-thumbs">
            <div class="product-gallery-thumb" [class.active]="selectedImage() === p.imagePrimary" (click)="selectImage(p.imagePrimary)">
              <img [src]="p.imagePrimary" [alt]="p.name + ' front'" />
            </div>
            <div class="product-gallery-thumb" [class.active]="selectedImage() === p.imageSecondary" (click)="selectImage(p.imageSecondary)">
              <img [src]="p.imageSecondary" [alt]="p.name + ' back'" />
            </div>
          </div>
        </div>
        <div class="product-info" appReveal [appRevealDelay]="120">
          <div class="product-info-category">{{ p.category | titlecase }}</div>
          <h1 class="product-info-name">{{ p.name }}</h1>
          <div class="product-info-price">
            <span class="sale">{{ p.price | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
            @if (p.compareAtPrice) {
              <span class="compare">{{ p.compareAtPrice | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
            }
          </div>
          <p class="product-info-desc">{{ p.description }}</p>

          <div class="product-info-section">
            <div class="product-info-label">Fabric</div>
            <div class="product-info-value">{{ p.fabric }}</div>
          </div>

          <div class="product-info-section">
            <div class="product-info-label">Available Colors</div>
            <div class="product-info-value">{{ p.colors.join(', ') }}</div>
          </div>

          <div class="product-info-section">
            <div class="product-info-label">Size</div>
            <div class="size-selector">
              @for (size of p.sizes; track size) {
                <button class="size-btn" [class.active]="selectedSize() === size" (click)="selectSize(size)">{{ size }}</button>
              }
            </div>
          </div>

          <div class="product-actions">
            <a routerLink="/contact" class="btn"><span>Book Appointment to Try On</span></a>
            <a routerLink="/contact" class="btn btn--outline"><span>Ask About This Piece</span></a>
          </div>

          <div class="product-meta">
            <strong>Details</strong>
            <ul>
              @for (detail of p.details; track detail) {
                <li>{{ detail }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    } @else {
      <div style="text-align: center; padding: 160px 24px">
        <h1 style="font-size: 24px; margin-bottom: 16px">Product Not Found</h1>
        <a routerLink="/shop" class="link-arrow">Back to Shop</a>
      </div>
    }
  `,
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);

  product = signal<Product | undefined>(undefined);
  selectedImage = signal<string>('');
  selectedSize = signal<string>('');

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const p = slug ? this.productsService.getBySlug(slug) : undefined;
      this.product.set(p);
      if (p) {
        this.selectedImage.set(p.imagePrimary);
        this.selectedSize.set(p.sizes[Math.floor(p.sizes.length / 2)] || p.sizes[0]);
      }
    });
  }

  selectImage(img: string) {
    this.selectedImage.set(img);
  }

  selectSize(size: string) {
    this.selectedSize.set(size);
  }
}
