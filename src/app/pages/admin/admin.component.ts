import { Component } from '@angular/core';
import { CardArtistPainelComponent } from "../../components/card-artist-painel/card-artist-painel.component";
import { UserPendentComponent } from "../../components/user-pendent/user-pendent.component";
import { ConteudoSinalizadoComponent } from "../../components/conteudo-sinalizado/conteudo-sinalizado.component";
import { NavbarComponent } from "../../components/navbar/navbar.component";

@Component({
  selector: 'app-admin',
  imports: [CardArtistPainelComponent, UserPendentComponent, ConteudoSinalizadoComponent, NavbarComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
option: any;
relatorio: any;

totalUsers: number = 1200;
totalMusics:number = 720;
sinalizedContent:number = 3;
verifiedUsers: number = 156;
section: string = "";





alternarSection(section:string){
  this.section = section;
}

}
