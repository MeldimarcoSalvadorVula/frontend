import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-artist-folowed',
  imports: [],
  templateUrl: './artist-folowed.component.html',
  styleUrl: './artist-folowed.component.scss'
})
export class ArtistFolowedComponent {

  @Input() image:string = "";
  @Input() name:string = "";
  @Input() category:string = "";
  @Input() seguidores:number = 0;

}
