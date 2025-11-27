import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-favorite-music',
  imports: [],
  templateUrl: './favorite-music.component.html',
  styleUrl: './favorite-music.component.scss'
})
export class FavoriteMusicComponent {

  @Input() image:string = "";
  @Input() title:string = "";
  @Input() author:string = "";
}
