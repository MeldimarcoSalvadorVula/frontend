import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-top-artist',
  imports: [],
  templateUrl: './top-artist.component.html',
  styleUrl: './top-artist.component.scss'
})
export class TopArtistComponent {

  @Input() image:string = "assests/capa.jpg";
  @Input() title:string = "João Santos";
  @Input() seguidores:number = 4100;

}
