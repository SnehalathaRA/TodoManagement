import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { UsersService } from '../auth/services/users.service';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-users',
  standalone: true,
  templateUrl: './users.html',
  styleUrls: ['./users.css'],

  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule
  ]
})
export class UsersComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'id',
    'name',
    'email',
    'username',
    'phone',
    'city',
    'state',
    'address',
    'isActive',
    'createdAt'
    
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private usersService: UsersService) {}

  ngAfterViewInit() {
    this.loadUsers(1, 5);
  }

  loadUsers(page: number, limit: number) {
    this.usersService.getUsers(page, limit).subscribe({
      next: (res: any) => {

        console.log("RESPONSE:", res);

        const users = res.data.records;

        this.dataSource.data = users;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => {
        console.log("ERROR:", err);
      }
    });
  }
}