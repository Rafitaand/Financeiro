// Importações: Component (criação de componentes), signal (estado reativo)
import { Component, signal } from '@angular/core';
// RouterOutlet: componente para exibir rotas (não usado aqui, mas importado)
import { RouterOutlet } from '@angular/router';
// Importa o componente Financa para usar no template
import { Financa } from "./financa/financa";

// Decorator: componente raiz da aplicação
@Component({
  selector: 'app-root', // Seletor: <app-root></app-root> no index.html
  imports: [ Financa], // Importa componente Financa para usar no template
  templateUrl: './app.html', // Template: arquivo HTML do componente
  styleUrl: './app.css' // Estilos: arquivo CSS do componente
})
// Classe: componente principal da aplicação
export class App {
  // Signal: variável reativa (valor muda automaticamente na view)
  protected readonly title = signal('movimentacao');
}

