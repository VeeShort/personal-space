import { Component, inject, input, output } from '@angular/core';
import { MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { PhotoRecord, PhotosApiService } from '../../../services/api/photos-api.service';
import { lastValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-photo-card',
  templateUrl: 'photo-card.component.html',
  styleUrl: 'photo-card.component.scss',
  imports: [
    MatMiniFabButton,
    MatIcon
  ],
})
export class PhotoCardComponent {
  private readonly photoApiService = inject(PhotosApiService);

  readonly photo = input<PhotoRecord>();
  readonly size = input(152);
  readonly deleted = output<string>();

  async onDelete(): Promise<void> {
    try {
      await lastValueFrom(this.photoApiService.delete(this.photo()?.id || ''));

      this.deleted.emit(this.photo()?.id || '');
    } catch (err) {
      if (err instanceof HttpErrorResponse) {
        alert("Error deleting record");
      }
    }
  }
}
