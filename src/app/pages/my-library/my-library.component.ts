import { Component } from '@angular/core';
import { CardPainelComponent } from "../../components/card-painel/card-painel.component";
import { CardPlaylistComponent } from "../../components/card-playlist/card-playlist.component";
import { ArtistFolowedComponent } from "../../components/artist-folowed/artist-folowed.component";
import { FavoriteMusicComponent } from "../../components/favorite-music/favorite-music.component";
import { HistoricCardComponent } from "../../components/historic-card/historic-card.component";
import { NavbarComponent } from "../../components/navbar/navbar.component";

@Component({
  selector: 'app-my-library',
  imports: [CardPainelComponent, CardPlaylistComponent, ArtistFolowedComponent, FavoriteMusicComponent, HistoricCardComponent, NavbarComponent],
  templateUrl: './my-library.component.html',
  styleUrl: './my-library.component.scss'
})
export class MyLibraryComponent {
section: string = "";
username: string = "Satoru Gojo";


alternarSection(section:string){
  this.section = section;
}
}
