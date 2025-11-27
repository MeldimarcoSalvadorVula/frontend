import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-painel',
  imports: [],
  templateUrl: './card-painel.component.html',
  styleUrl: './card-painel.component.scss'
})
export class CardPainelComponent {

  @Input() value:number = 3;
  @Input() description:string = "Músicas Favoritas"
}
