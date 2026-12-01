import { Component, inject, signal } from '@angular/core';
import { AnalyticsService } from './core/analytics/analytics.service';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './layout/footer/footer';
import { HeaderComponent } from './layout/header/header';
import { WhatsappFloatingComponent } from './layout/whatsapp-floating/whatsapp-floating';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFloatingComponent],
  template: `
    <a href="#main-content" class="skip-link">Pular para o conteúdo principal</a>
    <app-header />
    <router-outlet (activate)="conteudoCarregado.set(true)" />
    @if (conteudoCarregado()) {
      <app-footer />
    }
    <app-whatsapp-floating />
  `,
  styleUrl: './app.scss',
})
export class App {
  constructor() {
    inject(AnalyticsService).iniciar();
  }

  // O rodapé só aparece depois que a página da rota carrega: evita que ele surja no
  // topo e seja empurrado para baixo (salto de layout)
  protected readonly conteudoCarregado = signal(false);
}
