import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { TodosService } from '../auth/services/todos.service';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-todos',
  standalone: true,
  templateUrl: './todos.html',
  styleUrls: ['./todos.css'],

  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule
  ]
})
export class TodosComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'id',
    'title',
    'description',
    'isActive',
    'createdAt'
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private todosService: TodosService) {}

  ngAfterViewInit() {
    this.loadTodos(1, 5);
  }

  loadTodos(page: number, limit: number) {
    this.todosService.getTodos(page, limit).subscribe({
      next: (res: any) => {

        console.log("TODO RESPONSE:", res);

        const todos = res.data.data.records;

        this.dataSource.data = todos;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => {
        console.log("ERROR:", err);
      }
    });
  }
}