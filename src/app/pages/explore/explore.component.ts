import { Component } from '@angular/core';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { CategriaComponent } from "../../components/categria/categria.component";
import { MusicCardComponent } from "../../components/music-card/music-card.component";

@Component({
  selector: 'app-explore',
  imports: [NavbarComponent, CategriaComponent, MusicCardComponent],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.scss'
})
export class ExploreComponent {

}
