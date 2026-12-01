import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

type Gtag = (comando: 'event', evento: string, parametros?: Record<string, unknown>) => void;

/**
 * Mede os cliques que levam ao contato (WhatsApp e Instagram) no Google Analytics.
 * Usa um único ouvinte de clique no documento: qualquer link novo para o WhatsApp
 * é medido sem precisar alterar o componente onde ele está.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private iniciado = false;

  iniciar(): void {
    if (this.iniciado || !isPlatformBrowser(this.platformId)) return;
    this.iniciado = true;

    this.document.addEventListener('click', (evento) => this.aoClicar(evento), true);
  }

  private aoClicar(evento: Event): void {
    const alvo = evento.target;
    if (!(alvo instanceof Element)) return;

    const link = alvo.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;

    const href = link.href;
    if (href.includes('wa.me/')) {
      this.enviar('whatsapp_click', link);
    } else if (href.includes('instagram.com/')) {
      this.enviar('instagram_click', link);
    }
  }

  private enviar(evento: string, link: HTMLAnchorElement): void {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag !== 'function') return;

    gtag('event', evento, {
      link_location: this.localDoLink(link),
      link_text: (link.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 60),
      page_path: window.location.pathname,
    });
  }

  /** Em que parte da página o link está: cabeçalho, rodapé, botão flutuante ou seção. */
  private localDoLink(link: HTMLAnchorElement): string {
    if (link.closest('.whatsapp-floating')) return 'botao-flutuante';
    if (link.closest('header')) return 'cabecalho';
    if (link.closest('footer')) return 'rodape';
    const secao = link.closest('section[id], section[aria-labelledby]');
    return secao?.id || secao?.getAttribute('aria-labelledby') || 'pagina';
  }
}
