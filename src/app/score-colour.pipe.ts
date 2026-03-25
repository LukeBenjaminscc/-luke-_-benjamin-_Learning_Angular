import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'scoreColor',
  standalone: true
})
export class ScoreColorPipe implements PipeTransform {

  transform(score: number): string {
    if (score === 10) return '#008000';
    if (score >= 8)   return '#32cd32';
    if (score >= 6)   return '#ffff00';
    if (score >= 4)   return '#ffa500';
    return '#ff0000';
  }
}
