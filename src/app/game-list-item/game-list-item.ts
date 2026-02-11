import { Component, Input } from '@angular/core';
import Game from '../data/mock-content';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-game-list-item',
  imports: [NgIf, RouterLink],
  templateUrl: './game-list-item.html',
  styleUrl: './game-list-item.css',
})
export class GameListItem {
  @Input() game?: Game;
}
