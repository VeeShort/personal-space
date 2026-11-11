import { Component, signal } from '@angular/core';
import { ToolbarComponent } from '../components/toolbar/toolbar.component';
import { DrawerContainerComponent } from '../components/drawer-container/drawer-container.component';

@Component({
  imports: [
    ToolbarComponent,
    DrawerContainerComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('CMS');
}
