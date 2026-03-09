import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { GameService } from './game-service';
import Game from './data/mock-content';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-modify-list-item',
  imports: [ReactiveFormsModule, RouterLink, NgIf],
  template: `
    <div class="modify-container">
      <h2>Edit Game</h2>

      <div *ngIf="errorMessage" class="error-banner">
        {{ errorMessage }}
      </div>

      <form [formGroup]="gameForm" (ngSubmit)="onSave()">

        <label>
          Title
          <input type="text" formControlName="title" />
          <span class="error" *ngIf="gameForm.get('title')?.touched && gameForm.get('title')?.hasError('required')">
            Title is required.
          </span>
        </label>

        <label>
          Review
          <textarea formControlName="review" rows="5"></textarea>
          <span class="error" *ngIf="gameForm.get('review')?.touched && gameForm.get('review')?.hasError('required')">
            Review is required.
          </span>
        </label>

        <label>
          Score
          <input type="number" formControlName="score" />
          <span class="error" *ngIf="gameForm.get('score')?.touched && gameForm.get('score')?.hasError('required')">
            Score is required.
          </span>
        </label>

        <div class="actions">
          <button type="submit" [disabled]="gameForm.invalid">Save</button>
          <button type="button" (click)="onReset()">Reset</button>
          <a routerLink="/">Cancel</a>
        </div>

      </form>
    </div>
  `,
  styles: [`
    .modify-container {
      max-width: 500px;
      margin: 2rem auto;
      padding: 1.5rem;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    .error-banner {
      color: red;
      background: #ffe0e0;
      padding: 0.75rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    label {
      display: flex;
      flex-direction: column;
      margin-bottom: 1rem;
      font-weight: 600;
    }
    input, textarea {
      margin-top: 0.25rem;
      padding: 0.5rem;
      font-size: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    .error {
      color: red;
      font-size: 0.8rem;
      font-weight: normal;
      margin-top: 0.2rem;
    }
    .actions {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-top: 1rem;
    }
    button {
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    a {
      color: #007bff;
      text-decoration: none;
    }
  `]
})
export class ModifyListItem implements OnInit {
  gameForm!: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private gameService: GameService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.gameForm = this.fb.group({
      title:  ['', Validators.required],
      review: ['', Validators.required],
      score:  [null, Validators.required],
    });

    this.gameService.getGameById(id).subscribe({
      next: (game) => {
        if (game) {
          this.gameForm.patchValue({
            title:  game.title,
            review: game.review,
            score:  game.score,
          });
        }
      },
      error: (err) => this.errorMessage = 'Failed to load game: ' + err.message
    });
  }

  onSave(): void {
    if (this.gameForm.invalid) return;

    const id = Number(this.route.snapshot.paramMap.get('id'));
    const updatedGame: Game = {
      id,
      ...this.gameForm.value
    };

    this.gameService.updateGame(updatedGame).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => this.errorMessage = 'Failed to save game: ' + err.message
    });
  }

  onReset(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.gameService.getGameById(id).subscribe({
      next: (game) => {
        if (game) this.gameForm.patchValue(game);
      },
      error: (err) => this.errorMessage = 'Failed to reset form: ' + err.message
    });
  }
}
