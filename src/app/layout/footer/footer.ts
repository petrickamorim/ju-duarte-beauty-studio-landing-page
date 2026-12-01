import { Component } from '@angular/core';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_URL_AGENDAR,
  PHONE_DISPLAY,
} from '../../core/constants/contact.constants';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly instagramHandle = INSTAGRAM_HANDLE;
  readonly instagramUrl = INSTAGRAM_URL;
  readonly whatsappUrl = WHATSAPP_URL_AGENDAR;
  readonly phone = PHONE_DISPLAY;
}
