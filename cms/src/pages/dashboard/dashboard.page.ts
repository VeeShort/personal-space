import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Visit, VisitApiService } from '../../services/api/visit-api.service';
import { lastValueFrom } from 'rxjs';
import { HitApiService, HitResponse } from '../../services/api/hit-api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: 'dashboard.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage implements OnInit {
  private readonly visitApiService = inject(VisitApiService);
  private readonly hitApiService = inject(HitApiService);

  visits = signal<Visit>({ count: 0, lastWeek: [] });
  hits = signal<HitResponse>({ count: 0, lastWeek: [] });

  hitsLastWeek = computed(() => {
    let total = 0;

    this.hits().lastWeek.forEach(({ count }) => total += count);

    return total;
  });

  async ngOnInit(): Promise<void> {
    void this.initVisits();
    void this.initHits();
  }

  private async initVisits(): Promise<void> {
    const stats = await lastValueFrom(this.visitApiService.getStats());

    this.visits.set(stats);
  }

  private async initHits(): Promise<void> {
    const stats = await lastValueFrom(this.hitApiService.getStats());

    this.hits.set(stats);
  }
}
