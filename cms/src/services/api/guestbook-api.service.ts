import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

export type GuestbookMessage = {
  id: string;
  username: string;
  message: string;
  website: string;
  createdAt: string;
};

@Service()
export class GuestbookApiService {
  http = inject(HttpClient);

  getGuestbookMessages(): Observable<GuestbookMessage[]> {
    return this.http.get<GuestbookMessage[]>(Api.guestbook.getAllMessages);
  }

  // TODO: type
  createGuestbookMessage(params: Object): Observable<unknown> {
    return this.http.post(Api.guestbook.addMessage, { ...params });
  }

  // TODO: type
  deleteGuestbookMessage(id: string): Observable<unknown> {
    return this.http.delete(Api.guestbook.deleteMessage(id), {
      withCredentials: true,
    });
  }
}
