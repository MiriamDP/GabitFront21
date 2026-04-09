import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { withInterceptors } from '@angular/common/http';
import { authInterceptor } from '@shared/interceptors/auth.interceptor';
import { provideHttpClient } from '@angular/common/http';
import localeEs from '@angular/common/locales/es';
import { registerLocaleData } from '@angular/common';
import { provideLucideIcons, LucideAirVent, LucideAlarmClock, LucideFile, LucideSquareX } from '@lucide/angular';

registerLocaleData(localeEs);


export const appConfig: ApplicationConfig = {
  providers: [
    provideLucideIcons(LucideSquareX),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue:'es-ES'}
  ]
};






