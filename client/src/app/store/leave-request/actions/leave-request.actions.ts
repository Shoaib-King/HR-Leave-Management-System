import { createAction, props } from '@ngrx/store';
import {
  CreateLeaveRequestDto,
  LeaveRequestDto,
  UpdateLeaveRequestDto
} from '../../../core/models/leave-request.model';

export const loadLeaveRequests = createAction('[Leave Request] Load');
export const loadLeaveRequestsSuccess = createAction(
  '[Leave Request] Load Success',
  props<{ leaveRequests: LeaveRequestDto[] }>()
);
export const loadLeaveRequestsFailure = createAction(
  '[Leave Request] Load Failure',
  props<{ error: string }>()
);

export const createLeaveRequest = createAction(
  '[Leave Request] Create',
  props<{ dto: CreateLeaveRequestDto }>()
);
export const createLeaveRequestSuccess = createAction(
  '[Leave Request] Create Success',
  props<{ leaveRequest: LeaveRequestDto }>()
);
export const createLeaveRequestFailure = createAction(
  '[Leave Request] Create Failure',
  props<{ error: string }>()
);

export const updateLeaveRequest = createAction(
  '[Leave Request] Update',
  props<{ dto: UpdateLeaveRequestDto }>()
);
export const updateLeaveRequestSuccess = createAction(
  '[Leave Request] Update Success',
  props<{ id: number }>()
);
export const updateLeaveRequestFailure = createAction(
  '[Leave Request] Update Failure',
  props<{ error: string }>()
);

export const deleteLeaveRequest = createAction(
  '[Leave Request] Delete',
  props<{ id: number }>()
);
export const deleteLeaveRequestSuccess = createAction(
  '[Leave Request] Delete Success',
  props<{ id: number }>()
);
export const deleteLeaveRequestFailure = createAction(
  '[Leave Request] Delete Failure',
  props<{ error: string }>()
);

export const approveLeaveRequest = createAction(
  '[Leave Request] Approve',
  props<{ id: number }>()
);
export const approveLeaveRequestSuccess = createAction(
  '[Leave Request] Approve Success',
  props<{ id: number }>()
);
export const approveLeaveRequestFailure = createAction(
  '[Leave Request] Approve Failure',
  props<{ error: string }>()
);

export const rejectLeaveRequest = createAction(
  '[Leave Request] Reject',
  props<{ id: number; rejectReason: string }>()
);
export const rejectLeaveRequestSuccess = createAction(
  '[Leave Request] Reject Success',
  props<{ id: number }>()
);
export const rejectLeaveRequestFailure = createAction(
  '[Leave Request] Reject Failure',
  props<{ error: string }>()
);
