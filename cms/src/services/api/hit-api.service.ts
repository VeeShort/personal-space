import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

export type Hit = {
  date: string;
  count: number;
}

export type HitResponse = {
  count: number;
  lastWeek: Hit[],
};

@Service()
export class HitApiService {
  http = inject(HttpClient);

  getStats(): Observable<HitResponse> {
    return this.http.get<HitResponse>(Api.hit.stats);
  }
}
