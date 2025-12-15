import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Business } from './page/business/business';
import { Contact } from './page/contact/contact';
import { Cloud } from './page/business/cloud/cloud';
import { Data } from './page/business/data/data';
import { Cyber } from './page/business/cyber/cyber';

export const routes: Routes = [
    {path:'home',component:Home},{path:'business',component:Business},{path:'contact',component:Contact},{path:'business/cloud',component:Cloud},{path:'business/data',component:Data},{path:'business/cyber',component:Cyber}

];

