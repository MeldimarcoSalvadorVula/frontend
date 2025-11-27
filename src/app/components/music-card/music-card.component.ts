import { CommonModule } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-music-card',
  imports: [CommonModule],
  templateUrl: './music-card.component.html',
  styleUrl: './music-card.component.scss'
})
export class MusicCardComponent {
  @Input() title:string = "Louvor Eterno";
  @Input() author:string = "Maria Silva";
  @Input() categoria:string = "Contemporânea";
  @Input() musicCapa:string = "assests/capa.svg"

  denuncia:boolean = true;


  constructor(){

  }

  showActionsDenenuncias(){
    this.denuncia = !this.denuncia
  }

   getBackground(){
    return `url('${this.musicCapa}')`
  }

  /* @HostBinding('style.--bg-url')
  get backgroundUrlBinding() {
    // Passamos apenas a URL bruta, a formatação 'url()' fica no CSS
    return this.musicCapa;
  }*/

}
