import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-music-destaq',
  imports: [],
  templateUrl: './music-destaq.component.html',
  styleUrl: './music-destaq.component.scss'
})
export class MusicDestaqComponent {
  @Input() image:string = "";
  @Input() title:string = "";
  @Input() author:string = "";
  @Input() views:number = 0;

}
