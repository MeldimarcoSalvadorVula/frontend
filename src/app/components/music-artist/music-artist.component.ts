import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-music-artist',
  imports: [],
  templateUrl: './music-artist.component.html',
  styleUrl: './music-artist.component.scss'
})
export class MusicArtistComponent {
@Input() titleMusic: string = "Louvor Eterno";
@Input() status: any = "Publicado";
@Input() publicDate: string = " 15 ago";
@Input() likes: number = 1204 ;
@Input() downloads: number = 342;
@Input() streamsMusic: number = 12500;

list:boolean = true;


showActions(){
  this.list = !this.list
}

}
