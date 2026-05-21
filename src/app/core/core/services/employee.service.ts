import { Injectable } from '@angular/core';
import { Employee } from '../../../core/core/models/employee.model';
import { faker } from '@faker-js/faker';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [];

  constructor() {
    this.generateEmployees();
  }

  getEmployees(): Employee[] {
    return this.employees;
  }

  getEmployeeById(id: number): Employee | undefined {

    return this.employees.find(
      emp => emp.id === id
    );

  }

  private generateEmployees(): void {

    for (let i = 1; i <= 100; i++) {

      this.employees.push({
        id: i,
        username: faker.internet.username(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        birthDate: faker.date.birthdate(),
        basicSalary: faker.number.int({
          min: 3000000,
          max: 15000000
        }),
        status: faker.helpers.arrayElement([
          'Active',
          'Inactive'
        ]),
        group: faker.helpers.arrayElement([
          'Frontend',
          'Backend',
          'QA',
          'UI/UX',
          'DevOps'
        ]),
        description: faker.lorem.sentence()
      });

    }

  }

  updateEmployee(updatedEmployee: Employee): void {

    const index = this.employees.findIndex(
      emp => emp.id === updatedEmployee.id
    );

    if (index !== -1) {

      this.employees[index] = updatedEmployee;

    }

  }
  addEmployee(employee: Employee): void {

    this.employees.unshift(employee);

  }

  deleteEmployee(id: number): void {

    this.employees = this.employees.filter(
      emp => emp.id !== id
    );

  }

}