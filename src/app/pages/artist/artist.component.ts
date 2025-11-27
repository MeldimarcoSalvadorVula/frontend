import { Component, ElementRef, ViewChild } from '@angular/core';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { CardArtistPainelComponent } from "../../components/card-artist-painel/card-artist-painel.component";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormMusic } from '../../core/interfaces/FormMusic';
import { MusicArtistComponent } from "../../components/music-artist/music-artist.component";

@Component({
  selector: 'app-artist',
  imports: [NavbarComponent, CardArtistPainelComponent, ReactiveFormsModule, MusicArtistComponent],
  templateUrl: './artist.component.html',
  styleUrl: './artist.component.scss'
})
export class ArtistComponent {
section: string = "";
list:boolean = true;
listform:boolean = true;

@ViewChild('music') musi!: ElementRef<HTMLInputElement>



totalStreams:number = 37600;
totalDownlaods:number = 1021;
folowers:number = 0;
totalMusics:number = 3;

musicList:any[] = []





@ViewChild('genero') inputGenero!:ElementRef

musicForm!:FormGroup<FormMusic>


constructor(){

  this.musicForm = new FormGroup({
    music: new FormControl('', [Validators.required]),
    titleMusic: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    genero:new FormControl('', [Validators.required]),
    duration: new FormControl('')
  })

}

showList(){
  this.list = !this.list
}


updateCategory(event:Event):void{
  const value = (event.target as HTMLLIElement).textContent;
  this.inputGenero.nativeElement.value = value;
  this.showList()
}


alternarSection(section:string){
  this.section = section;
}

showform(){
  this.listform = !this.listform
}



}
