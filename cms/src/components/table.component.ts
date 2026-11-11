import { Component, computed, input } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

export type TableColumn<T> = {
  header: string;
  value: string | number;
};

export type TableRowAction<T> = {
  action: (row: T) => void,
  icon: MatIcon,
};

@Component({
  selector: 'app-table',
  templateUrl: 'table.component.html',
  imports: [
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule,
  ],
})
export class TableComponent<T> {
  readonly dataSource = input<MatTableDataSource<T>>(new MatTableDataSource());
  readonly columns = input<TableColumn<T>[]>([]);
  readonly actions = input<TableRowAction<T>[]>([]);

  displayedColumns = computed(() => {
    return this.columns().map(column => column.header.toLowerCase());
  });
}
