import { Component, Input } from '@angular/core';
import { Game } from '../game-list/game-list';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-game-list-item',
  imports: [NgIf],
  templateUrl: './game-list-item.html',
  styleUrl: './game-list-item.css',
})
export class GameListItem {
  @Input() game!: Game;
}
