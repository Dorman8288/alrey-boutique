import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../shared/services/products.service';
import { Product } from '../../shared/models/product.model';
import { TitleCasePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, TitleCasePipe, CurrencyPipe],
  template: `
    @if (product()) {
      <div class="product-detail">
        <div class="product-gallery">
          <div class="product-gallery-main">
            <img [src]="selectedImage()" [alt]="product()!.name" />
          </div>
          <div class="product-gallery-thumbs">
            <div class="product-gallery-thumb" [class.active]="selectedImage() === product()!.imagePrimary" (click)="selectImage(product()!.imagePrimary)">
              <img [src]="product()!.imagePrimary" [alt]="product()!.name + ' front'" />
            </div>
            <div class="product-gallery-thumb" [class.active]="selectedImage() === product()!.imageSecondary" (click)="selectImage(product()!.imageSecondary)">
              <img [src]="product()!.imageSecondary" [alt]="product()!.name + ' back'" />
            </div>
          </div>
        </div>
        <div class="product-info">
          <div class="product-info-category">{{ product()!.category | titlecase }}</div>
          <h1 class="product-info-name">{{ product()!.name }}</h1>
          <div class="product-info-price">
            <span class="sale">{{ product()!.price | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
            @if (product()!.compareAtPrice) {
              <span class="compare">{{ product()!.compareAtPrice | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
            }
          </div>
          <p class="product-info-desc">{{ product()!.description }}</p>

          <div class="product-info-section">
            <div class="product-info-label">Fabric</div>
            <div class="product-info-value">{{ product()!.fabric }}</div>
          </div>

          <div class="product-info-section">
            <div class="product-info-label">Available Colors</div>
            <div class="product-info-value">{{ product()!.colors.join(', ') }}</div>
          </div>

          <div class="product-info-section">
            <div class="product-info-label">Size</div>
            <div class="size-selector">
              @for (size of product()!.sizes; track size) {
                <button class="size-btn" [class.active]="selectedSize() === size" (click)="selectSize(size)">{{ size }}</button>
              }
            </div>
          </div>

          <div class="product-actions">
            <a routerLink="/contact" class="btn btn--block">Book Appointment to Try On</a>
            <a routerLink="/contact" class="btn btn--outline btn--block">Ask About This Piece</a>
          </div>

          <div class="product-meta">
            <div><strong>Details:</strong></div>
            <ul style="margin: 8px 0 0 20px; list-style: disc">
              @for (detail of product()!.details; track detail) {
                <li>{{ detail }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    } @else {
      <div style="text-align: center; padding: 120px 24px">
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
