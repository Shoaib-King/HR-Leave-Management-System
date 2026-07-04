import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LeaveBalanceDto } from '../models/leave-balance.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveBalanceService {
  private readonly url = `${environment.apiUrl}/LeaveBalance`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<LeaveBalanceDto[]> {
    return this.http.get<LeaveBalanceDto[]>(this.url);
  }

  getByEmployeeId(employeeId: number): Observable<LeaveBalanceDto[]> {
    return this.http.get<LeaveBalanceDto[]>(`${this.url}/employee/${employeeId}`);
  }
}
