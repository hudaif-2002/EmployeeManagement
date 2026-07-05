import {
  Component,
  ChangeDetectorRef,
  inject,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../shared/interfaces/employee';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

  employees: Employee[] = [];

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {

    this.employeeService.getEmployees().subscribe({

      next: (data) => {

        this.employees = data;

        // Temporary workaround
        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(error);

      }

    });

  }

  delete(id: number) {

    const result = confirm("Are you sure you want to delete this employee?");

    if (!result)
      return;

    this.employeeService.deleteEmployee(id).subscribe({

      next: () => {

        alert("Employee Deleted Successfully");

        this.loadEmployees();

      },

      error: (error) => {

        console.log(error);

      }

    });

  }

}