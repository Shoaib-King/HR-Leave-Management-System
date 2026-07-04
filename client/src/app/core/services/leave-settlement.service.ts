import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateLeaveSettlementDto,
  LeaveSettlementDto
} from '../models/leave-settlement.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveSettlementService {
  private readonly url = `${environment.apiUrl}/LeaveSettlement`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<LeaveSettlementDto[]> {
    return this.http.get<LeaveSettlementDto[]>(this.url);
  }

  create(dto: CreateLeaveSettlementDto): Observable<LeaveSettlementDto> {
    return this.http.post<LeaveSettlementDto>(this.url, dto);
  }
}
