export interface LeaveRequestDto {
  id: number;
  employeeId: number;
  employeeName: string;
  leaveTypeId: number;
  leaveTypeName: string;
  startDate: string;
  endDate: string;
  daysRequested: number;
  reason: string;
  status: string;
  rejectReason: string | null;
}

export interface CreateLeaveRequestDto {
  employeeId: number;
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface UpdateLeaveRequestDto {
  id: number;
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface RejectLeaveRequestBody {
  rejectReason: string;
}
