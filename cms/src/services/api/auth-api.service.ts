import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

export type LoginData = {
  username: string;
  password: string;
}

@Service()
export class AuthApiService {
  http = inject(HttpClient);

  me(): Observable<Object> {
    return this.http.get(Api.auth.me, { withCredentials: true });
  }

  login(params: LoginData): Observable<Object> {
    return this.http.post(Api.auth.login, {
      ...params
    }, {
      withCredentials: true,
    });
  }

  logout(): Observable<unknown> {
    return this.http.post(Api.auth.logout, null, { withCredentials: true });
  }
}
