import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);

  @Input('appRevealDelay') delay = 0;

  private observer?: IntersectionObserver;

  ngOnInit() {
    const native = this.el.nativeElement;
    native.classList.add('reveal');
    if (this.delay) {
      native.style.setProperty('--reveal-delay', `${this.delay}ms`);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    this.observer.observe(native);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
