import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  token:string | null = window.localStorage.getItem('token')

  constructor(private authService:AuthService){
  }

  verifyToken(){
    return this.authService.isLoggedIn()
  }

  verifyRole(role:string){
    return this.authService.hasRole(role)
  }

  logout():void{
    this.authService.logout()
  }

}
