import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-pendent',
  imports: [],
  templateUrl: './user-pendent.component.html',
  styleUrl: './user-pendent.component.scss'
})
export class UserPendentComponent {
  @Input() email:string = "pedro@email.com";
  @Input() name: string = "Pedro Santos";
  @Input() documentos: number = 3;
  @Input() date:string = " 2 dias atrás";
  @Input() userCategoria:string = "Artista";
}
