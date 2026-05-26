import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { withInterceptors } from '@angular/common/http';
import { authInterceptor } from '@shared/interceptors/auth.interceptor';
import { provideHttpClient } from '@angular/common/http';
import localeEs from '@angular/common/locales/es';
import { registerLocaleData } from '@angular/common';
import { provideLucideIcons } from '@lucide/angular';
import { ICONS_AVAILABLE } from './utils/lucide-icons-availables';

registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [
    provideLucideIcons(...Object.values(ICONS_AVAILABLE)),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,   withInMemoryScrolling({
    scrollPositionRestoration: 'top'
  })),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue: 'es-ES' }
  ]
};