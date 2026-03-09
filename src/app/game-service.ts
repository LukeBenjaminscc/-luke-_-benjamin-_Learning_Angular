import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import Game from './data/mock-content';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private apiUrl = 'api/games';
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {} // end constructor

  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  } // end getGames

  getGameById(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  } // end getGameById

  createGame(game: Game): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, game, this.httpOptions)
      .pipe(catchError(this.handleError));
  } // end createGame

  updateGame(game: Game): Observable<Game> {
    return this.http.put<Game>(this.apiUrl, game, this.httpOptions)
      .pipe(catchError(this.handleError));
  } // end updateGame

  deleteGame(id: number): Observable<Game> {
    return this.http.delete<Game>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(catchError(this.handleError));
  } // end deleteGame

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  } // end handleError

} // end GameService

