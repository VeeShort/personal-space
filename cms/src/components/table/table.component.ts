import { Component, computed, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

export type TableColumn<T> = {
  header: string;
  value: (item: T) => string | number;
};

export type TableRowAction<T> = {
  icon: string,
  action: (row: T) => void,
};

@Component({
  selector: 'app-table',
  templateUrl: 'table.component.html',
  imports: [
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
  ],
})
export class TableComponent<T> {
  readonly dataSource = input<MatTableDataSource<T>>(new MatTableDataSource());
  readonly columns = input<TableColumn<T>[]>([]);
  readonly actions = input<TableRowAction<T>[]>([]);

  displayedColumns = computed(() => {
    const columns = this.columns().map(column => column.header.toLowerCase());

    if (this.actions().length) {
      columns.push('actions');
    }

    return columns;
  });
}
