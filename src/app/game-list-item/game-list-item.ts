import { Component, Input } from '@angular/core';
import Game from '../data/mock-content';
import { NgIf, UpperCasePipe, DecimalPipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScoreLabelPipe } from '../score-label.pipe';
import { ScoreColorPipe } from '../score-colour.pipe';

@Component({
  selector: 'app-game-list-item',
  imports: [NgIf, RouterLink, UpperCasePipe, DecimalPipe, SlicePipe, ScoreLabelPipe, ScoreColorPipe, ScoreColorPipe],
  templateUrl: './game-list-item.html',
  styleUrl: './game-list-item.css',
})
export class GameListItem {
  @Input() game?: Game;
}
