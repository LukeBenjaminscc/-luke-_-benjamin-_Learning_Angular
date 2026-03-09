import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import Game from './data/mock-content';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const games: Game[] = [
      { id: 0, title: 'Elden Ring', description: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.', score: 10, review: '' },
      { id: 1, title: 'Disco Elysium', description: "You're a detective with a unique skill system at your disposal and a whole city to carve your path across.", score: 10, review: '' },
      { id: 2, title: 'Celeste', description: 'Help Madeline survive her inner demons on her journey to the top of Celeste Mountain.', score: 8, review: '' },
      { id: 3, title: 'Omori', description: 'Explore a strange world full of colorful friends and foes.', score: 7, review: '' },
      { id: 4, title: 'Clair Obscur: Expedition 33', description: 'Lead the members of Expedition 33 on their quest to destroy the Paintress.', score: 9, review: '' },
      { id: 5, title: 'Hollow Knight', description: 'Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes.', score: 10, review: '' }
    ];
    return { games };
  }

  genId(games: Game[]): number {
    return games.length > 0
      ? Math.max(...games.map(g => g.id)) + 1
      : 1;
  }
}
