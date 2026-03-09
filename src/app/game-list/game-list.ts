import { Component, OnInit } from '@angular/core';
import { GameListItem } from '../game-list-item/game-list-item';
import { NgForOf, NgIf } from '@angular/common';
import Game from '../data/mock-content';
import { GameService } from '../game-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-game-list',
  imports: [GameListItem, NgForOf, NgIf, RouterLink],
  templateUrl: './game-list.html',
  styleUrl: './game-list.css',
})
export class GameList implements OnInit {
  games: Game[] = [];
  errorMessage: string = '';

  constructor(private gameService: GameService) { }

  ngOnInit(): void {
    this.gameService.getGames().subscribe({
      next: (games: Game[]) => this.games = games,
      error: (err) => this.errorMessage = 'Failed to load games: ' + err.message
    });
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this game?')) {
      this.gameService.deleteGame(id).subscribe({
        next: () => {
          this.gameService.getGames().subscribe({
            next: (games: Game[]) => this.games = games,
            error: (err) => this.errorMessage = 'Failed to refresh games: ' + err.message
          });
        },
        error: (err) => this.errorMessage = 'Failed to delete game: ' + err.message
      });
    }
  }
}
