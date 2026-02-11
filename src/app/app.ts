import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { GameList } from './game-list/game-list';
import Game from './data/mock-content';
import { GameListItem } from './game-list-item/game-list-item';
import { GameService } from './game-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, GameList, GameListItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('lukeBenjaminLearningAngular');

  featuredGame?: Game;

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.gameService.getGameById(1).subscribe(game => {
      this.featuredGame = game;
    });
  }

} // end App
