import { Routes } from '@angular/router';
import { GameList } from './game-list/game-list';
import { GameListItem } from './game-list-item/game-list-item';
import { ModifyListItem } from './modify-list-item';
import { PageNotFound } from './page-not-found';

export const routes: Routes = [
  { path: '',               component: GameList },
  { path: 'game/:id',       component: GameListItem },
  { path: 'game/:id/edit',  component: ModifyListItem },
  { path: '**',             component: PageNotFound }
];

