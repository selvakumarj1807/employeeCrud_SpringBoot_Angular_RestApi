import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/employee';
import { EmployeeService } from 'src/app/services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private service: EmployeeService, private router: Router) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.service.getEmployees().subscribe({
      next: data => this.employees = data,
      error: err => console.error('Could not load employees', err)
    });
  }

  addEmployee(): void {
    this.router.navigate(['/employees/add']);
  }

  editEmployee(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  viewEmployee(id: number): void {
    this.router.navigate(['/employees/view', id]);
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {  // or use a modal
      this.service.deleteEmployee(id).subscribe({
        next: () => this.loadEmployees(),
        error: err => console.error('Delete failed', err)
      });
    }
  }
}
