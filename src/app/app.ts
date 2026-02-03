import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GameList} from './game-list/game-list';
import Game from './data/mock-content';
import {GameListItem} from './game-list-item/game-list-item';
import {GameService} from './game-service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GameList, GameListItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lukeBenjaminLearningAngular');

  featuredGame?: Game;

  constructor(private gameService: GameService) {
  }

  ngOnInit(): void {
    // Get a specific game by ID (using ID 1 - Disco Elysium)
    // You can change this to any ID: 0, 1, 2, 3, 4, or 5
    this.gameService.getGameById(1).subscribe(game => {
      this.featuredGame = game;
    });
  }

} // end App
