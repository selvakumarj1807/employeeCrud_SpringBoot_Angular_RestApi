import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from 'src/app/services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent implements OnInit {
  form!: FormGroup;
  id: number | null = null;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router   // keep it private, we’ll call it via a method
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      emailId: ['', [Validators.required, Validators.email]]
    });

    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        this.id = +idStr;
        this.isEdit = true;
        this.service.getEmployee(this.id).subscribe(emp => this.form.patchValue(emp));
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;
    if (this.isEdit && this.id) {
      this.service.updateEmployee(this.id, payload).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: err => console.error('Update failed', err)
      });
    } else {
      this.service.createEmployee(payload).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: err => console.error('Create failed', err)
      });
    }
  }

  // ✅ Fix for "Cancel" button
  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
