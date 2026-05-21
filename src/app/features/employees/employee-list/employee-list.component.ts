import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Router, RouterLink } from '@angular/router';

import { FormsModule } from '@angular/forms';

import {
  MatTableModule,
  MatTableDataSource
} from '@angular/material/table';

import {
  MatPaginatorModule,
  MatPaginator
} from '@angular/material/paginator';

import {
  MatSortModule,
  MatSort
} from '@angular/material/sort';

import { MatButtonModule } from '@angular/material/button';

import { MatInputModule } from '@angular/material/input';

import { MatFormFieldModule } from '@angular/material/form-field';

import {
  MatSnackBar,
  MatSnackBarModule
} from '@angular/material/snack-bar';

import { MatIconModule } from '@angular/material/icon';

import { EmployeeService } from '../../../core/core/services/employee.service';

import { Employee } from '../../../core/core/models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent
  implements OnInit, AfterViewInit {

  dataSource = new MatTableDataSource<Employee>();

  displayedColumns: string[] = [
    'id',
    'username',
    'firstName',
    'email',
    'group',
    'action'
  ];

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {

    this.loadEmployees();

  }

  ngAfterViewInit(): void {

    this.dataSource.paginator = this.paginator;

    this.dataSource.sort = this.sort;

  }

  loadEmployees(): void {

    this.dataSource.data =
      this.employeeService.getEmployees();

  }

  applyFilter(event: Event): void {

    const filterValue =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter =
      filterValue.trim().toLowerCase();

  }

  goToAddEmployee(): void {

    this.router.navigate([
      '/employees/add'
    ]);

  }

  editEmployee(id: number): void {

    this.router.navigate([
      '/employees/edit',
      id
    ]);

  }

  deleteEmployee(id: number): void {

    const confirmDelete = confirm(
      'Yakin ingin menghapus employee ini?'
    );

    if (!confirmDelete) return;

    this.employeeService.deleteEmployee(id);

    this.loadEmployees();

    this.snackBar.open(
      'Employee berhasil dihapus',
      'Close',
      {
        duration: 3000,
        panelClass: ['error-snackbar']
      }
    );

  }

  logout(): void {

    localStorage.removeItem('isLoggedIn');

    this.router.navigate(['/login']);

  }

}