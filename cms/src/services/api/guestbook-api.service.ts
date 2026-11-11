import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

@Service()
export class GuestbookApiService {
  http = inject(HttpClient);

  // TODO: types
  getGuestbookMessages(): Observable<unknown> {
    return this.http.get<unknown>(Api.guestbook.getAllMessages);
  }

  // TODO: types
  createGuestbookMessage(params: Object): Observable<unknown> {
    return this.http.post(Api.guestbook.addMessage, { ...params });
  }

  // TODO: return type
  deleteGuestbookMessage(id: string): Observable<unknown> {
    return this.http.delete(Api.guestbook.deleteMessage(id), {
      withCredentials: true,
    });
  }
}
