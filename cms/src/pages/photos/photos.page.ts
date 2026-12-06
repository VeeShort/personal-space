import { Component, inject, signal } from '@angular/core';
import { Photo, PhotosApiService } from '../../services/api/photos-api.service';
import { TableColumn, TableComponent, TableRowAction } from '../../components/table/table.component';
import { MatTableDataSource } from '@angular/material/table';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-photos-page',
  templateUrl: 'photos.page.html',
  imports: [
    TableComponent,
  ],
})
export class PhotosPage {
  readonly apiService = inject(PhotosApiService);

  readonly dataSource = signal(new MatTableDataSource<Photo>([]));
  readonly columns: TableColumn<Photo>[] = [
    {
      header: 'id',
      value: (item) => item.id,
    },
    {
      header: 'created at',
      value: (item) => new Date(item.createdAt).toDateString(),
    },
  ];
  readonly actions: TableRowAction<Photo>[] = [
    {
      icon: 'delete_forever',
      action: (item) => {}, // TBD
    }
  ];

  ngOnInit(): void {
    void this.getAllRecords();
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    console.log('file', file);

    if (!file) {
      return;
    }

    await lastValueFrom(this.apiService.upload(file));
  }

  uploadFile(): void {
    // console.log(file);
    // return;
    // this.apiService.upload(file);
  }

  private async getAllRecords(): Promise<void> {
    const photos = await lastValueFrom(this.apiService.getAll());

    this.dataSource().data = photos;
  }
}
