import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Department } from '../../shared/interfaces/department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private http = inject(HttpClient);

  private api = `${environment.apiUrl}/Department`;

  getDepartments() {
    return this.http.get<Department[]>(this.api);
  }
}