import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { MusicComponent } from './pages/music/music.component';
import { ExploreComponent } from './pages/explore/explore.component';
import { SignupComponent } from './pages/signup/signup.component';
import { MyLibraryComponent } from './pages/my-library/my-library.component';
import { ArtistComponent } from './pages/artist/artist.component';

export const routes: Routes = [

  {
    path: "",
    component: HomeComponent
  },

  {
    path: 'home',
    component:HomeComponent
  },

  {
    path: 'login',
    component:LoginComponent
  },

  {
    path:'signup',
    component: SignupComponent,
  },

  {
    path: 'song',
    component: MusicComponent
  },
  {
      path:'explore',
      component:ExploreComponent
  },

  {
    path:"dashboard",
    component:MyLibraryComponent
  },

  {
    path:"artist",
    component:ArtistComponent
  }


];
