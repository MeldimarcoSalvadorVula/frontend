import { Component } from '@angular/core';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { MusicDestaqComponent } from "../../components/music-destaq/music-destaq.component";
import { TopArtistComponent } from "../../components/top-artist/top-artist.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, MusicDestaqComponent, TopArtistComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  CheckedArtists:number = 156;
  totalUsers:number = 1200
  totalMusicas:number = 720
items: any;
}
