import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { provideIonicAngular } from '@ionic/angular/standalone';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// 👇 Esta línea es clave
defineCustomElements(window);

bootstrapApplication(AppComponent, {
  providers: [
    provideIonicAngular({
      mode: 'md',
    }),
    provideRouter(routes),
    provideHttpClient(),
  ],
}).catch(err => console.error(err));
