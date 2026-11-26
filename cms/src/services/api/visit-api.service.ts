import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Api } from '../../constants/api';
import { Observable } from 'rxjs';

export type Visit = {
  count: number;
  lastWeek: string[],
};

@Service()
export class VisitApiService {
  http = inject(HttpClient);

  getStats(): Observable<Visit> {
    return this.http.get<Visit>(Api.visit.stats);
  }
}
