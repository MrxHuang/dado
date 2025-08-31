import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dado',
  standalone: true,
  imports: [],
  templateUrl: './dado.html',
  styleUrl: './dado.css'
})
export class DadoComponent {
  @Input() valor: number = 1;
}
