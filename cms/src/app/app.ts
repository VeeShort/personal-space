import { Component, computed, inject, signal } from '@angular/core';
import { DrawerContainerComponent } from '../components/drawer-container/drawer-container.component';
import { MatProgressBar } from '@angular/material/progress-bar';
import { LoaderService } from '../services/loader.service';

@Component({
  imports: [
    MatProgressBar,
    DrawerContainerComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('CMS');
  private readonly loaderService = inject(LoaderService);

  isLoaderVisible = computed(() => {
    return this.loaderService.loading();
  });
}
