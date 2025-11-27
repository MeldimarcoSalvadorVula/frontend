import { Component, ElementRef, ViewChild } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { CardPlaylistInfoComponent } from "../../components/card-playlist-info/card-playlist-info.component";

@Component({
  selector: 'app-music',
  imports: [NavbarComponent, CardPlaylistInfoComponent],
  templateUrl: './music.component.html',
  styleUrl: './music.component.scss'
})
export class MusicComponent {

  music:string = "assests/Jessé Aguiar _ Alívio [Clipe Oficial] [JgLFoArntlI].mp3"




//@ViewChild('currentTime') currentTime!:ElementRef<HTMLSpanElement>
@ViewChild('progressMusic') progressMusic!:ElementRef<HTMLInputElement>
//@ViewChild('totalTime') totalTime!:ElementRef
@ViewChild('left') left!:ElementRef<HTMLImageElement>
@ViewChild('play') play!:ElementRef<HTMLImageElement>
@ViewChild('right') right!:ElementRef<HTMLImageElement>
@ViewChild('volume') volume!:ElementRef<HTMLInputElement>
@ViewChild('audio') audio!:ElementRef<HTMLAudioElement>;



playing:boolean = false;

title: string = "Louvor Eterno";
author: string = "Maria Silva";
//musicTime: number = this.audio.nativeElement.duration;
musicCapa:string = "assests/capa.jpg"
//actualTime: string = this.audio.nativeElement.currentTime.toString();
items: number = 3;
actualTime: string = "00:00"
musicTime: string = "03:00"




constructor(){
}


executar(){
  console.log(this.audio)
  this.musicTime = this.audio.nativeElement.duration.toString();
  this.actualTime = this.audio.nativeElement.currentTime.toString();

}

actualizarTime(){
  this.progressMusic.nativeElement.value = this.audio.nativeElement.currentTime.toString();
  this.actualTime = this.formaTime(this.audio.nativeElement.currentTime);

}


InputSlider() {
   this.audio.nativeElement.currentTime = parseInt(this.progressMusic.nativeElement.value)

}

setVolume() {
  this.audio.nativeElement.volume = parseInt(this.volume.nativeElement.value) / 100;

}

modifyStateMusic():void{
  if(this.playing){
        this.audio.nativeElement.pause()
       this.playing = false;
        this.play.nativeElement.src = "assests/play.svg"

  }else{
    this.audio.nativeElement.play(),
    this.playing = true;
    this.play.nativeElement.src = "assests/pause.svg"
  }



}

formaTime(time:number):string{
  const minutes = Math.floor(time  / 60);
  const secounds = Math.round(time % 60)

 // console.log(`${minutes >=10 ? minutes : `0${minutes}` }:${secounds >=10 ? secounds : `0${secounds}`}`)
  return `${minutes >=10 ? minutes : `0${minutes}`}:${secounds >=10 ? secounds : `0${secounds}`}`
}

DefineTime(){
  this.progressMusic.nativeElement.max = this.audio.nativeElement.duration.toString()
  this.musicTime = this.formaTime(this.audio.nativeElement.duration)
  this.actualTime = this.formaTime(this.audio.nativeElement.currentTime)
}

formatData(musicCapa:string, author:string, title:string){
  this.musicCapa = musicCapa;
  this.author = author;
  this.title = title
}




}
