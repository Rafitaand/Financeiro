// Importações: tipos e funções para configurar a aplicação Angular
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
// provideRouter: configuração de rotas da aplicação
import { provideRouter } from '@angular/router';
// provideHttpClient: habilita requisições HTTP (GET, POST, DELETE, etc)
import { provideHttpClient } from '@angular/common/http';

// Importa array de rotas definidas em app.routes.ts
import { routes } from './app.routes';

// Configuração global da aplicação Angular
export const appConfig: ApplicationConfig = {
  providers: [
    // Listener: captura erros globais do navegador
    provideBrowserGlobalErrorListeners(),
    // Zone.js: detecção de mudanças (eventCoalescing otimiza performance)
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Router: configura sistema de rotas com array de rotas
    provideRouter(routes),
    // HttpClient: habilita serviço HTTP para comunicação com API
    provideHttpClient()
  ]
};
