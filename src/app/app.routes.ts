import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ShopComponent } from './features/shop/shop.component';
import { ProductDetailComponent } from './features/product/product-detail.component';
import { ServicesComponent } from './features/services/services.component';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { ShippingReturnsComponent } from './features/policies/shipping-returns.component';
import { SizeGuideComponent } from './features/policies/size-guide.component';
import { FaqComponent } from './features/policies/faq.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Alrey Boutique | Elegant Evening Dresses & Formal Gowns'
  },
  {
    path: 'shop',
    component: ShopComponent,
    title: 'Shop | Alrey Boutique'
  },
  {
    path: 'shop/:category',
    component: ShopComponent,
    title: 'Shop | Alrey Boutique'
  },
  {
    path: 'product/:slug',
    component: ProductDetailComponent,
    title: 'Product | Alrey Boutique'
  },
  {
    path: 'services',
    component: ServicesComponent,
    title: 'Services | Alrey Boutique'
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About | Alrey Boutique'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact | Alrey Boutique'
  },
  {
    path: 'policies/shipping-returns',
    component: ShippingReturnsComponent,
    title: 'Shipping & Returns | Alrey Boutique'
  },
  {
    path: 'policies/size-guide',
    component: SizeGuideComponent,
    title: 'Size Guide | Alrey Boutique'
  },
  {
    path: 'policies/faq',
    component: FaqComponent,
    title: 'FAQ | Alrey Boutique'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
