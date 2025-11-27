import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-playlist',
  imports: [CommonModule],
  templateUrl: './card-playlist.component.html',
  styleUrl: './card-playlist.component.scss'
})
export class CardPlaylistComponent {
  @Input() image:string = "assests/capa.jpg";
  @Input() title:string = "";
  @Input() quantity:number = 0;


  getBackground(){
    return `url('${this.image})`
  }
}
