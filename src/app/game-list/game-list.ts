import { Component, OnInit } from '@angular/core';
import { GameListItem } from '../game-list-item/game-list-item';
import { NgForOf } from '@angular/common';
import Game from '../data/mock-content';
import { GameService } from '../game-service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-game-list',
  imports: [GameListItem, NgForOf, RouterLink],
  templateUrl: './game-list.html',
  styleUrl: './game-list.css',
})
export class GameList implements OnInit {
  games: Game[] = [];

  constructor(private gameService: GameService) { }

  ngOnInit(): void {
    this.gameService.getGames().subscribe((games: Game[]) => {
      this.games = games;
    });
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this game?')) {
      this.gameService.deleteGame(id).subscribe(() => {
        // Refresh the list after deleting
        this.gameService.getGames().subscribe((games: Game[]) => {
          this.games = games;
        });
      });
    }
  }
}
