import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginResponse } from '../interfaces/loginResponse';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiUrl = "htttp://localhost:3333"

  constructor(private httpClient: HttpClient) { }

  login(email:string, password:string){
    return this.httpClient.post<LoginResponse>(this.apiUrl+"/auth",
       {email, password}).pipe(

        tap((value) => {
          localStorage.setItem("auth-token", value.auth_token)
        })


       )
  }


  singupUser(username:string, email:string, password:string, role:string){
    return this.httpClient.post<LoginResponse>(this.apiUrl+"/users", {
      username,
      email,
      password,
      role
    }).pipe(
      tap((value) => {
          localStorage.setItem("auth-token", value.auth_token)
      })
    )
  }


  singupArtist(username:string, email:string, password:string, role:string, artistName:string, prova:File, bio:string, categoryMusic:string){
    return this.httpClient.post<LoginResponse>(this.apiUrl+"/users", {
      username,
      email,
      password,
      role,
      artistName,
      bio,
      categoryMusic,
      prova,
      

    }).pipe(
      tap((value) => {
          localStorage.setItem("auth-token", value.auth_token)
      })
    )
  }
}
