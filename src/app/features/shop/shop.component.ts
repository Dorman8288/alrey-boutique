import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../shared/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card.component';
import { Product } from '../../shared/models/product.model';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-shop',
  imports: [ProductCardComponent, TitleCasePipe],
  template: `
    <section class="shop-layout">
      <aside class="shop-sidebar">
        <h3>Categories</h3>
        <div class="shop-filters">
          <button class="shop-filter-btn" [class.active]="!activeCategory" (click)="filter('')">All Products</button>
          <button class="shop-filter-btn" [class.active]="activeCategory === 'dresses'" (click)="filter('dresses')">Dresses</button>
          <button class="shop-filter-btn" [class.active]="activeCategory === 'two-piece'" (click)="filter('two-piece')">Two-Piece Sets</button>
          <button class="shop-filter-btn" [class.active]="activeCategory === 'tops'" (click)="filter('tops')">Tops</button>
          <button class="shop-filter-btn" [class.active]="activeCategory === 'outerwear'" (click)="filter('outerwear')">Outerwear</button>
          <button class="shop-filter-btn" [class.active]="activeCategory === 'gowns'" (click)="filter('gowns')">Gowns</button>
        </div>
      </aside>
      <div class="shop-main">
        <div class="shop-header">
          <div class="eyebrow">The Collection</div>
          <h1 class="section-title" style="font-size: clamp(32px, 4vw, 48px)">
            {{ activeCategory ? (activeCategory | titlecase) : 'All Products' }}
          </h1>
          <p class="shop-count">{{ filteredProducts.length }} pieces available</p>
        </div>
        <div class="product-grid">
          @for (product of filteredProducts; track product.slug) {
            <app-product-card [product]="product" />
          }
        </div>
        @if (filteredProducts.length === 0) {
          <div style="text-align: center; padding: 80px 0; color: var(--muted)">
            <p>No products found in this category.</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class ShopComponent {
  activeCategory = '';
  filteredProducts: Product[] = [];

  constructor(private route: ActivatedRoute, private productsService: ProductsService) {
    this.route.paramMap.subscribe((params) => {
      this.activeCategory = params.get('category') || '';
      this.updateProducts();
    });
  }

  filter(category: string) {
    this.activeCategory = category;
    this.updateProducts();
  }

  private updateProducts() {
    this.filteredProducts = this.productsService.getByCategory(this.activeCategory);
  }
}
