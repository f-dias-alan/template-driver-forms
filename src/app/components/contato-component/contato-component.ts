import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contato-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contato-component.html',
  styleUrl: './contato-component.css'
})
export class ContatoComponent {

  contato = {
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  };

  enviar(form: NgForm) {

    console.log('Dados enviados:');
    console.log(form.value);

    form.resetForm();
  }
}