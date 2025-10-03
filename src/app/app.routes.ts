import { Routes } from '@angular/router';
import {CountComponent} from "./count/count.component";

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'count',
    component: CountComponent
  }
];
