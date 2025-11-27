import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-artist-painel',
  imports: [],
  templateUrl: './card-artist-painel.component.html',
  styleUrl: './card-artist-painel.component.scss'
})
export class CardArtistPainelComponent {
@Input() title: string = "";
@Input() value: number = 3;
@Input() icon: string = "";

}
