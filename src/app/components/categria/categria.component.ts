import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-categria',
  imports: [CommonModule],
  templateUrl: './categria.component.html',
  styleUrl: './categria.component.scss'
})
export class CategriaComponent{
  @Input() musics:number = 185;
  @Input() categoriaNome:string = "Adoração"
  @Input() imagePath:string = "assests/capa.jpg"
  @ViewChild('image') image!:ElementRef<HTMLDivElement>



  constructor(){
  }

  getBackground(){
    return `url('${this.imagePath}')`
  }
}
