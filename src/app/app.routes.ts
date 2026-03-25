import { Routes } from '@angular/router';
import { GameList } from './game-list/game-list';

export const routes: Routes = [
  { path: '',              component: GameList },
  { path: 'game/:id',      loadComponent: () => import('./game-list-item/game-list-item').then(m => m.GameListItem) },
  { path: 'game/:id/edit', loadComponent: () => import('./modify-list-item').then(m => m.ModifyListItem) },
  { path: '**',            loadComponent: () => import('./page-not-found').then(m => m.PageNotFound) }
];
