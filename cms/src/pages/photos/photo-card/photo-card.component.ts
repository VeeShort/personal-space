import { Component, input } from '@angular/core';

@Component({
  selector: 'app-photo-card',
  templateUrl: 'photo-card.component.html',
  styleUrl: 'photo-card.component.scss',
})
export class PhotoCardComponent {
  readonly size = input(152);
  readonly src = input();
}
