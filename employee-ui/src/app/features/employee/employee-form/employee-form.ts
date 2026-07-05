import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../../core/services/employee.service';
import { DepartmentService } from '../../../core/services/department.service';

import { Department } from '../../../shared/interfaces/department';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './employee-form.html',
  standalone:true,
  styleUrls: ['./employee-form.css']
})
export class EmployeeForm implements OnInit {

  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private departmentService = inject(DepartmentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  departments: Department[] = [];

  employeeId = 0;

  employeeForm = this.fb.group({

    name: ['', Validators.required],

    email: ['', [Validators.required, Validators.email]],

    salary: [0, Validators.required],

    departmentId: [0, Validators.required]

  });

  ngOnInit() {

    this.loadDepartments();

    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.employeeId) {

      this.employeeService.getEmployeeById(this.employeeId)

      .subscribe(employee => {

        this.employeeForm.patchValue(employee);

      });

    }

  }

  loadDepartments() {

    this.departmentService.getDepartments()

    .subscribe(data => this.departments = data);

  }

 save() {

  console.log("==========================");
  console.log("SAVE METHOD STARTED");

  // Entire Form
  console.log("Form Valid :", this.employeeForm.valid);
  console.log("Form Status:", this.employeeForm.status);
  console.log("Form Value :", this.employeeForm.value);

  console.log("--------------------------");
  console.log("Individual Controls");

  Object.keys(this.employeeForm.controls).forEach(key => {

    const control = this.employeeForm.get(key);

    console.log(
      `Control: ${key}`,
      {
        value: control?.value,
        valid: control?.valid,
        status: control?.status,
        errors: control?.errors
      }
    );

  });

  console.log("--------------------------");

  if (this.employeeForm.invalid) {
    console.log("❌ FORM IS INVALID");
    return;
  }

  console.log("✅ FORM IS VALID");

  console.log("Employee Id :", this.employeeId);

  if (this.employeeId) {

    console.log("➡ UPDATE EMPLOYEE");

    const request = this.employeeForm.value as any;

    console.log("Request Body :", request);

    this.employeeService.updateEmployee(this.employeeId, request)
      .subscribe({

        next: (response) => {

          console.log("✅ UPDATE SUCCESS");
          console.log(response);

          alert("Employee Updated Successfully");

          this.router.navigate(['/employees']);

        },

        error: (err) => {

          console.log("❌ UPDATE FAILED");
          console.error(err);

        }

      });

  }
  else {

    console.log("➡ CREATE EMPLOYEE");

    const request = this.employeeForm.value as any;

    console.log("Request Body :", request);

    this.employeeService.createEmployee(request)
      .subscribe({

        next: (response) => {

          console.log("✅ CREATE SUCCESS");
          console.log(response);

          alert("Employee Added Successfully");

          this.router.navigate(['/employees']);

        },

        error: (err) => {

          console.log("❌ CREATE FAILED");
          console.error(err);

        }

      });

  }

  console.log("SAVE METHOD FINISHED");
}

 
}