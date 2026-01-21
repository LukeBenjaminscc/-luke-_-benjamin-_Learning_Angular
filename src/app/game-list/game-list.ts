import { Component } from '@angular/core';
import {from} from 'rxjs';

// @ts-ignore
@Component({
  selector: 'app-game-list',
  imports: [],
  templateUrl: './game-list.html',
  styleUrl: './game-list.css',
})

export interface Game{
  id: number;
  title: string;
  description: string;
  score: number;
  review?: string;
} // end Game

export class GameList {

}
