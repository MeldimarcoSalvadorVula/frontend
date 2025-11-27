import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-playlist-info',
  imports: [],
  templateUrl: './card-playlist-info.component.html',
  styleUrl: './card-playlist-info.component.scss'
})
export class CardPlaylistInfoComponent {
@Input() author: string = "Maria Silva";
@Input() title: string = "Louvor Eterno";
@Input() active:boolean = false;


}
