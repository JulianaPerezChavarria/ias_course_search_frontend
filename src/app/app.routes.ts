import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { Landing } from './presentation/public/pages/landing/landing';

export const routes: Routes = [
  { path: '', component: Landing },
];

