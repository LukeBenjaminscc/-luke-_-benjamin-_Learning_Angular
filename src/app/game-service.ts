import { Injectable } from '@angular/core';
import Game, {GAMES} from './data/mock-content';
import {Observable, of} from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class GameService {
  private games: Game[] = [...GAMES];

  constructor() {

  } // end constructor

  getGames(): Observable<Game[]> {
    return of(this.games);
  } // end getGames

  createGame(game: Game): Observable<Game[]>{
    this.games.push(game);
    return of (this.games);
  } // end createGame

  updateGame(game: Game ): Observable<Game[]>{
    const index = this.games.findIndex(g => g.id === game.id);
    if (index!== -1){
      this.games[index] = game;
    } // end if
    return of (this.games);
  } // end updateGame

  deleteGame(id: number): Observable<Game | undefined>{
    const index = this.games.findIndex(g => g.id === id);
    let deletedGame: Game | undefined;

    if(index!== -1){
      deletedGame = this.games[index];
      this.games.splice(index, 1);
    } // end if
    return of (deletedGame);

  } // end deleteGame

  getGameById(id: number): Observable<Game | undefined> {
    const game = this.games.find(g => g.id === id);
    return of(game);
  }// end
}

