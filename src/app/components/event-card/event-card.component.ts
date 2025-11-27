import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-event-card',
  imports: [],
  templateUrl: './event-card.component.html',
  styleUrl: './event-card.component.scss'
})
export class EventCardComponent {

  @Input() image:string = "";
  @Input() date:string = "";
  @Input() title:string = ""
  @Input() location:string = "";
  @Input() artist:number = 0;
  @Input() participants:number = 0;

}
