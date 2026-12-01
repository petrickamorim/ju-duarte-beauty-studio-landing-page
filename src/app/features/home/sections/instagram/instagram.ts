import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../../../core/constants/contact.constants';

const BEHOLD_SCRIPT = 'https://w.behold.so/widget.js';

@Component({
  selector: 'app-instagram',
  standalone: true,
  imports: [SectionHeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './instagram.html',
  styleUrl: './instagram.scss',
})
export class InstagramComponent implements AfterViewInit, OnDestroy {
  readonly instagramUrl = INSTAGRAM_URL;
  readonly instagramHandle = INSTAGRAM_HANDLE;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly widget = viewChild.required<ElementRef<HTMLElement>>('widget');
  private observer?: IntersectionObserver;

  /** Só baixa o script do Behold quando a seção está perto de aparecer na tela. */
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (!('IntersectionObserver' in window)) {
      this.carregarScript();
      return;
    }

    this.observer = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          this.carregarScript();
          this.observer?.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    this.observer.observe(this.widget().nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private carregarScript(): void {
    if (document.querySelector(`script[src="${BEHOLD_SCRIPT}"]`)) return;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = BEHOLD_SCRIPT;
    document.head.append(script);
  }
}
