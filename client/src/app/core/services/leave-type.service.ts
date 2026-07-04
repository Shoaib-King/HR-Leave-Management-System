import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateLeaveTypeDto,
  LeaveTypeDto,
  UpdateLeaveTypeDto
} from '../models/leave-type.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeService {
  private readonly url = `${environment.apiUrl}/LeaveType`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<LeaveTypeDto[]> {
    return this.http.get<LeaveTypeDto[]>(this.url);
  }

  getById(id: number): Observable<LeaveTypeDto> {
    return this.http.get<LeaveTypeDto>(`${this.url}/${id}`);
  }

  create(dto: CreateLeaveTypeDto): Observable<LeaveTypeDto> {
    return this.http.post<LeaveTypeDto>(this.url, dto);
  }

  update(dto: UpdateLeaveTypeDto): Observable<LeaveTypeDto> {
    return this.http.put<LeaveTypeDto>(this.url, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
