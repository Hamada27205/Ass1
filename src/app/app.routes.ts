import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { NotFound } from './not-found/not-found';
import { All } from './all/all';
import { Eda } from './eda/eda';
import { Port } from './port/port';

export const routes: Routes = [
{path:"", redirectTo :"home" ,pathMatch:"full"},
{path:"home",component:Home},
{path:"about",component:About},
{path:"contact",component:Contact,children:[
    {path:"", redirectTo :"all" ,pathMatch:"full"},
    {path:"all",component:All},
    {path:"eda",component:Eda},
    {path:"port",component:Port},
],},
{path:"**",component:NotFound},
];

