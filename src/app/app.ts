import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnnouncementBarComponent } from './shared/components/announcement-bar.component';
import { HeaderComponent } from './shared/components/header.component';
import { FooterComponent } from './shared/components/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AnnouncementBarComponent, HeaderComponent, FooterComponent],
  template: `
    <app-announcement-bar />
    <app-header />
    <main>
      <router-outlet />
    </main>
    <app-footer />
  `,
  styleUrls: ['./app.scss']
})
export class App {}
