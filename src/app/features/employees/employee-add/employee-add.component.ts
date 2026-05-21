import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../../core/core/services/employee.service';
import { Employee } from '../../../core/core/models/employee.model';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.scss']
})
export class EmployeeAddComponent implements OnInit {

  maxDate = new Date();

  groups: string[] = [
    'Frontend',
    'Backend',
    'QA',
    'UI/UX',
    'DevOps',
    'Mobile',
    'Security',
    'Data',
    'Cloud',
    'Support'
  ];
  employeeId?: number;
  isEditMode = false;

  employeeForm = this.fb.group({
    username: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: [null, Validators.required],
    basicSalary: ['', Validators.required],
    status: ['', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private employeeService: EmployeeService
  ) { }


  onSave(): void {

    if (this.employeeForm.invalid) {

      this.employeeForm.markAllAsTouched();

      return;

    }

    if (this.isEditMode) {

      const updatedEmployee: Employee = {
        id: this.employeeId!,
        username: this.employeeForm.value.username || '',
        firstName: this.employeeForm.value.firstName || '',
        lastName: this.employeeForm.value.lastName || '',
        email: this.employeeForm.value.email || '',
        birthDate: this.employeeForm.value.birthDate ?? new Date(),
        basicSalary: Number(this.employeeForm.value.basicSalary),
        status: this.employeeForm.value.status || '',
        group: this.employeeForm.value.group || '',
        description: this.employeeForm.value.description || ''
      };
      this.employeeService.updateEmployee(
        updatedEmployee
      );

      alert('Employee berhasil diupdate');

    } else {

      const newEmployee: Employee = {

        id: this.employeeService.getEmployees().length + 1,

        username: this.employeeForm.value.username || '',

        firstName: this.employeeForm.value.firstName || '',

        lastName: this.employeeForm.value.lastName || '',

        email: this.employeeForm.value.email || '',

        birthDate:
          this.employeeForm.value.birthDate ?? new Date(),

        basicSalary:
          Number(this.employeeForm.value.basicSalary),

        status: this.employeeForm.value.status || '',

        group: this.employeeForm.value.group || '',

        description:
          this.employeeForm.value.description || ''

      };

      this.employeeService.addEmployee(newEmployee);

      alert('Employee berhasil disimpan');

    }
    this.router.navigate(['/employees']);

  }

  onCancel(): void {

    this.router.navigate(['/employees']);

  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;

      this.employeeId = Number(id);

      const employee = this.employeeService
        .getEmployeeById(this.employeeId);

      if (!employee) return;

      this.employeeForm.patchValue({
        username: employee.username,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        birthDate: employee.birthDate as any,
        basicSalary: employee.basicSalary as any,
        status: employee.status,
        group: employee.group,
        description: employee.description
      });

    }

  }

}