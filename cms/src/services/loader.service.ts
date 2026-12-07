import { Service, signal } from '@angular/core';

@Service()
export class LoaderService {
  loading = signal(false);

  showLoader() {
    this.loading.set(true);
  }

  hideLoader() {
    this.loading.set(false);
  }
}
