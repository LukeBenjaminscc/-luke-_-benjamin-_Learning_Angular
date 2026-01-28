import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {from} from 'rxjs';
import { Game } from './game-list/game-list';
import {NgForOf, NgIf} from '@angular/common';
import {GameListItem} from './game-list-item/game-list-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgForOf, NgIf, GameListItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lukeBenjaminLearningAngular');

} // end App
