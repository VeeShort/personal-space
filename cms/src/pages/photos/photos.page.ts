import { Component, inject, signal } from '@angular/core';
import { PhotoRecord, PhotosApiService } from '../../services/api/photos-api.service';
import { lastValueFrom } from 'rxjs';
import { PhotoCardComponent } from './photo-card/photo-card.component';

@Component({
  selector: 'app-photos-page',
  templateUrl: 'photos.page.html',
  styleUrl: 'photos.page.scss',
  imports: [
    PhotoCardComponent,
  ],
})
export class PhotosPage {
  readonly apiService = inject(PhotosApiService);

  photos = signal<PhotoRecord[]>([]);

  ngOnInit(): void {
    void this.getAllRecords();
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const photo = await lastValueFrom(this.apiService.upload(file));

    this.photos.update(val => [photo, ...val]);

    input.value = '';
  }

  onPhotoDeleted(id: string): void {
    this.photos.update(val => val.filter(p => p.id !== id));
  }

  private async getAllRecords(): Promise<void> {
    const photos = await lastValueFrom(this.apiService.getAll());

    this.photos.set(photos);
  }
}
