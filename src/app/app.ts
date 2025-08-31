import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DadoComponent } from './dado/dado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DadoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Juego de Dados');
  
  valor1: number = 1;
  valor2: number = 1;
  valor3: number = 1;
  resultado: string = '';

  constructor() {
    this.inicializarValores();
  }

  retornarAleatorio(): number {
    return Math.floor(Math.random() * 6) + 1;
  }

  tirar(): void {
    this.valor1 = this.retornarAleatorio();
    this.valor2 = this.retornarAleatorio();
    this.valor3 = this.retornarAleatorio();
    
    if (this.valor1 === this.valor2 && this.valor2 === this.valor3) {
      this.resultado = '¡Ganó!';
    } else {
      this.resultado = 'Perdió';
    }
  }

  private inicializarValores(): void {
    this.valor1 = this.retornarAleatorio();
    this.valor2 = this.retornarAleatorio();
    this.valor3 = this.retornarAleatorio();
  }
}
