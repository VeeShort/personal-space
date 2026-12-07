import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from '../../constants/api';

export type Photo = {
  url: string,
  width: number,
  height: number,
};

export type PhotoRecord = {
  id: string,
  createdAt: string,
  thumb: Photo,
  full: Photo,
};

@Service()
export class PhotosApiService {
  http = inject(HttpClient);

  upload(file: File): Observable<PhotoRecord> {
    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<PhotoRecord>(
      Api.photos.all,
      formData,
      {
        withCredentials: true,
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      }
    );
  }

  getAll(): Observable<PhotoRecord[]> {
    return this.http.get<PhotoRecord[]>(Api.photos.all);
  }

  delete(id: string): Observable<string> {
    return this.http.delete<string>(Api.photos.delete(id), { withCredentials: true });
  }
}
