export interface LeaveTypeDto {
  id: number;
  name: string;
  defaultBalance: number;
  isAccrued: boolean;
  accrualRate: number | null;
}

export interface CreateLeaveTypeDto {
  name: string;
  defaultBalance: number;
  isAccrued: boolean;
  accrualRate: number | null;
}

export interface UpdateLeaveTypeDto {
  id: number;
  name: string;
  defaultBalance: number;
  isAccrued: boolean;
  accrualRate: number | null;
}
