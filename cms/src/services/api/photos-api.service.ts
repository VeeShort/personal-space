import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from '../../constants/api';

export type Photo = {
  id: string,
  filename: string,
  width: number,
  height: number,
  createdAt: string,
};

@Service()
export class PhotosApiService {
  http = inject(HttpClient);

  upload(file: File): Observable<string> {
    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<string>(
      Api.photos.all,
      formData,
      {
        withCredentials: true,
      }
    );
  }

  getAll(): Observable<Photo[]> {
    return this.http.get<Photo[]>(Api.photos.all);
  }
}
