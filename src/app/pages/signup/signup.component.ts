import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { signupFormUser } from '../../core/interfaces/singupForm';
import { LoginService } from '../../core/services/login.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators,  } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { signupFormArtist } from '../../core/interfaces/signupFormArtist';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit{


  singupForm!:FormGroup

  @ViewChild('genero') inputGenero!:ElementRef;
  @ViewChild('acordoLei') acordoLei!:ElementRef;
  @ViewChild('acordo') acordo!:ElementRef;
  @ViewChild('artist') checkArtist!:ElementRef;
  @ViewChild('eyePassword') eye!:ElementRef<HTMLImageElement>



  isArtist:boolean = false;
  list:boolean = true;


  constructor(private formBuildder: FormBuilder, privateloginService:LoginService){}

      ngOnInit(): void {
    // Inicializamos o formulário básico no ngOnInit, que é o ciclo de vida correto
    this.singupForm = this.formBuildder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }





  verifyArtist() {
    this.isArtist = !this.isArtist;

     if (this.isArtist) {
      // Se for artista, adiciona os controles extras
      this.singupForm.addControl('artistName', new FormControl('', [Validators.required, Validators.maxLength(30)]));
      this.singupForm.addControl('bio', new FormControl('', [Validators.required, Validators.maxLength(100)]));
      this.singupForm.addControl('genero', new FormControl('', [Validators.required]));
      this.singupForm.addControl('prova', new FormControl('', [Validators.required]));
      // Note que os checkboxes de acordo devem ser gerenciados de outra forma se precisarem de validação no FormGroup.
    } else {
      // Se não for artista, remove os controles extras
      this.singupForm.removeControl('artistName');
      this.singupForm.removeControl('bio');
      this.singupForm.removeControl('genero');
      this.singupForm.removeControl('prova');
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

