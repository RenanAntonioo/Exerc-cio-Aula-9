import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
 
@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
})
export class App {
 
  tarefas: string[] = [];
 
  platformId = inject(PLATFORM_ID);
 
  constructor() {
 
    if (isPlatformBrowser(this.platformId)) {
 
      const dados = localStorage.getItem('tarefas');
 
      if (dados) {
        this.tarefas = JSON.parse(dados);
      }
 
    }
  }
 
  adicionar(valor: string) {
 
    const texto = valor.trim();
 
    if (!texto) return;
 
    this.tarefas.push(texto);
 
    if (isPlatformBrowser(this.platformId)) {
 
      localStorage.setItem(
        'tarefas',
        JSON.stringify(this.tarefas)
      );
 
    }
  }
}
 