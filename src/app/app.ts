import { Component } from '@angular/core';
import { ContatoComponent } from './components/contato-component/contato-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContatoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}