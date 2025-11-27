import { Component, ElementRef,  ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { loginForm } from '../../core/interfaces/loginForm';
import { LoginService } from '../../core/services/login.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})


export class LoginComponent {



  loginForm!:FormGroup<loginForm>

  @ViewChild('genero') inputGenero!:ElementRef;
  @ViewChild('acordoLei') acordoLei!:ElementRef<HTMLInputElement>;
  @ViewChild('acordo') acordo!:ElementRef;
  @ViewChild('artist') checkArtist!:ElementRef<HTMLInputElement>;
  @ViewChild('eyePassword') eye!:ElementRef<HTMLImageElement>



  login:boolean = true;
  artist:boolean = false;
  list:boolean = false;

  constructor(loginService:LoginService, route:Router){
      if(this.login){
        this.loginForm = new FormGroup({
          email:new FormControl('', [Validators.required, Validators.email]),
          password:new FormControl('', [Validators.required, Validators.minLength(6)])
        })
      }else{
        this.loginForm = new FormGroup({
            email:new FormControl('', [Validators.required, Validators.email]),
            password:new FormControl('', [Validators.required, Validators.minLength(6)])
        })
      }
  }


  alterarForm(name:string, event:Event){
    if(name == "login"){
      const target = (event.target as HTMLElement)
      this.login = true;



    }else{
      this.login = false;
    }

  }

  verifyArtist() {
    const input = this.checkArtist.nativeElement.checked
   if(input){
    return true;
   }else{
    return false;
   }
}


showList(){
  this.list = !this.list
}


updateCategory(event:Event):void{
  const value = (event.target as HTMLLIElement).textContent;
  this.inputGenero.nativeElement.value = value;
  this.showList()
}

showPasword(input: HTMLInputElement) {
  if(input.type === "password"){
    input.type = "text"
    this.eye.nativeElement.src ="assests/eye-off.svg"
  }else{
    input.type = "password"
    this.eye.nativeElement.src ="assests/eye.svg"

  }
}

}
