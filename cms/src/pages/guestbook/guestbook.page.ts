import { Component, inject, signal } from '@angular/core';
import { TableColumn, TableComponent, TableRowAction } from '../../components/table/table.component';
import { MatTableDataSource } from '@angular/material/table';
import { GuestbookApiService, GuestbookMessage } from '../../services/api/guestbook-api.service';
import { lastValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-guestbook-page',
  templateUrl: 'guestbook.page.html',
  imports: [
    TableComponent,
  ],
})
export class GuestbookPage {
  readonly dataSource = signal(new MatTableDataSource<GuestbookMessage>([]));

  readonly columns: TableColumn<GuestbookMessage>[] = [
    {
      header: 'id',
      value: (item) => item.id,
    },
    {
      header: 'username',
      value: (item) => item.username,
    },
    {
      header: 'message',
      value: (item) => item.message,
    },
    {
      header: 'website',
      value: (item) => item.website,
    },
    {
      header: 'created at',
      value: (item) => new Date(item.createdAt).toDateString(),
    },
  ];
  readonly actions: TableRowAction<GuestbookMessage>[] = [
    {
      icon: 'delete_forever',
      action: (item) => this.deleteRecord(item),
    }
  ];

  private readonly guestbookApiService = inject(GuestbookApiService);

  ngOnInit(): void {
    void this.getAllRecords();
  }

  private async getAllRecords(): Promise<void> {
    const messages = await lastValueFrom(this.guestbookApiService.getGuestbookMessages());

    this.dataSource().data = messages;
  }

  private async deleteRecord(record: GuestbookMessage): Promise<void> {
    try {
      await lastValueFrom(this.guestbookApiService.deleteGuestbookMessage(record.id));
    } catch(err) {
      if (err instanceof HttpErrorResponse) {
        alert("Error deleting record");
      }
    }
  }
}
