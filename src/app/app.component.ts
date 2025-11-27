import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExploreComponent } from "./pages/explore/explore.component";
import { MusicCardComponent } from "./components/music-card/music-card.component";
import { CardPainelComponent } from "./components/card-painel/card-painel.component";
import { CardPlaylistInfoComponent } from "./components/card-playlist-info/card-playlist-info.component";
import { CardPlaylistComponent } from './components/card-playlist/card-playlist.component';
import { TopArtistComponent } from "./components/top-artist/top-artist.component";
import { CategriaComponent } from "./components/categria/categria.component";
import { ArtistComponent } from "./pages/artist/artist.component";
import { AdminComponent } from "./pages/admin/admin.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ExploreComponent, MusicCardComponent, CardPainelComponent, CardPlaylistInfoComponent, TopArtistComponent, CategriaComponent, ArtistComponent, AdminComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';
}
