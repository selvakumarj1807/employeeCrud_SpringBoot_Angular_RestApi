import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/employee';

@Component({
  selector: 'app-employee-view',
  templateUrl: './employee-view.component.html'
})
export class EmployeeViewComponent implements OnInit {
  employee?: Employee;

  constructor(private service: EmployeeService, private route: ActivatedRoute, public router: Router) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    if (id) {
      this.service.getEmployee(id).subscribe(e => this.employee = e);
    }
  }
}
