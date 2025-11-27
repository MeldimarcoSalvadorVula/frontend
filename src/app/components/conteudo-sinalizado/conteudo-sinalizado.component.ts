import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-conteudo-sinalizado',
  imports: [],
  templateUrl: './conteudo-sinalizado.component.html',
  styleUrl: './conteudo-sinalizado.component.scss'
})
export class ConteudoSinalizadoComponent {
@Input() author: string = "Ana Costa";
@Input() title: string = "Música Estranha";
@Input() date: string = "30 min atrás";
@Input() relatorios:number =  8;
@Input() denuncyType: string = "Conteudo Inapropriado";

}
