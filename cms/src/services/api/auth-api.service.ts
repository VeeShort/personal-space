import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

export type LoginParams = {
  username: string;
  password: string;
}

@Service()
export class AuthApiservice {
  http = inject(HttpClient);

  login(params: LoginParams): Observable<Object> {
    return this.http.post(Api.login, {
      ...params
    });
  }
}
