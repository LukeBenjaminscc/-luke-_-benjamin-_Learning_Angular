import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import {GameService} from './game-service';
import Game from './data/mock-content';

@Component({
  selector: 'app-modify-list-item',
  imports: [FormsModule, RouterLink, NgIf],
  template: `
    <div class="modify-container" *ngIf="game as g; else notFound">
      <h2>Edit Game</h2>

      <label>
        Title
        <input type="text" [(ngModel)]="g.title" />
      </label>

      <label>
        Review
        <textarea [(ngModel)]="g.review" rows="5"></textarea>
      </label>

      <label>
        Score
        <input type="number" [(ngModel)]="g.score" min="0" max="10" />
      </label>

      <div class="actions">
        <button (click)="onSave()">Save</button>
        <a routerLink="/">Cancel</a>
      </div>
    </div>

    <ng-template #notFound>
      <p>Game not found. <a routerLink="/">Go back home.</a></p>
    </ng-template>
  `,
})
export class ModifyListItem implements OnInit {
  game?: Game;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gameService: GameService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.gameService.getGameById(id).subscribe(game => {
      this.game = game ? { ...game } : undefined;
    });
  }

  onSave(): void {
    if (this.game) {
      this.gameService.updateGame(this.game).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
