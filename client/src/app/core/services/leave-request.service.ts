import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateLeaveRequestDto,
  LeaveRequestDto,
  RejectLeaveRequestBody,
  UpdateLeaveRequestDto
} from '../models/leave-request.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveRequestService {
  private readonly url = `${environment.apiUrl}/leaverequests`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<LeaveRequestDto[]> {
    return this.http.get<LeaveRequestDto[]>(this.url);
  }

  getById(id: number): Observable<LeaveRequestDto> {
    return this.http.get<LeaveRequestDto>(`${this.url}/${id}`);
  }

  create(dto: CreateLeaveRequestDto): Observable<LeaveRequestDto> {
    return this.http.post<LeaveRequestDto>(this.url, dto);
  }

  update(dto: UpdateLeaveRequestDto): Observable<void> {
    return this.http.put<void>(this.url, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  approve(id: number): Observable<void> {
    return this.http.post<void>(`${this.url}/${id}/approve`, {});
  }

  reject(id: number, body: RejectLeaveRequestBody): Observable<void> {
    return this.http.post<void>(`${this.url}/${id}/reject`, body);
  }
}
