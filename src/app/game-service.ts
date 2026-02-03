import { Injectable } from '@angular/core';
import {Game, GAMES} from './data/mock-content';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private games: Game[] = [...GAMES];

  constructor() {

  }

  getGames(): Observable<Game[]> {
    return of(this.games);
  }
}

