export interface LeaveSettlementDto {
  id: number;
  employeeId: number;
  leaveTypeId: number;
  adjustment: number;
  remarks: string;
  createdDate: string;
}

export interface CreateLeaveSettlementDto {
  employeeId: number;
  leaveTypeId: number;
  adjustment: number;
  remarks: string;
}
