import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeesService {
  private employees = [
    {
      id: 1,
      name: 'Ahmed',
      age: '23',
      salary: 12000,
    },
    {
      id: 2,
      name: 'Ali',
      age: '25',
      salary: 15000,
    },
    {
      id: 3,
      name: 'Hazem',
      age: '28',
      salary: 20000,
    },
  ];

  getEmployees() {
    return this.employees;
  }

  getEmployeeById(id: number) {
    return this.employees.find((employee) => employee.id === id);
  }

  getHighestPaidEmployee() {
    let highest = this.employees[0];
    this.employees.forEach((emp) => {
      if (emp.salary > highest.salary) {
        highest = emp;
      }
    });
    return highest;
  }
}
