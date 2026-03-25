import { Pipe, PipeTransform, OnInit } from '@angular/core';

@Pipe({
  name: 'scoreLabel',
  standalone: true
})
export class ScoreLabelPipe implements PipeTransform, OnInit {
  ngOnInit(): void {
      throw new Error("Method not implemented.");
  }
  transform(score: number): string {
    if (score === 10) return 'Masterpiece';
    if (score >= 8)   return 'Great';
    if (score >= 6)   return 'Decent';
    if (score >= 4)   return 'Mediocre';
    return 'Poor';
  }
}
