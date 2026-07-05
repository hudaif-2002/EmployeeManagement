import { Injectable,inject } from '@angular/core';
import { Department } from '../../shared/interfaces/department';
import { Employee } from '../../shared/interfaces/employee';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private http = inject(HttpClient);
  private  url = `${environment.apiUrl}/Employee`;

  getEmployees() {
    return this.http.get<Employee[]>(this.url);
  }

  getEmployeeById(id: number) {
    return this.http.get<Employee>(`${this.url}/${id}`);
  }

  createEmployee(employee: Employee) {
     console.log("EmployeeService.createEmployee()");
  console.log(employee);
    return this.http.post<Employee>(this.url, employee);
  }

  updateEmployee(id: number, employee: Employee) {
    return this.http.put<Employee>(`${this.url}/${id}`, employee);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

}
