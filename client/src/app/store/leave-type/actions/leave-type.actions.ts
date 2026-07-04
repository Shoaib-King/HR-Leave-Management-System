import { createAction, props } from '@ngrx/store';
import {
  CreateLeaveTypeDto,
  LeaveTypeDto,
  UpdateLeaveTypeDto
} from '../../../core/models/leave-type.model';

export const loadLeaveTypes = createAction('[Leave Type] Load');
export const loadLeaveTypesSuccess = createAction(
  '[Leave Type] Load Success',
  props<{ leaveTypes: LeaveTypeDto[] }>()
);
export const loadLeaveTypesFailure = createAction(
  '[Leave Type] Load Failure',
  props<{ error: string }>()
);

export const createLeaveType = createAction(
  '[Leave Type] Create',
  props<{ dto: CreateLeaveTypeDto }>()
);
export const createLeaveTypeSuccess = createAction(
  '[Leave Type] Create Success',
  props<{ leaveType: LeaveTypeDto }>()
);
export const createLeaveTypeFailure = createAction(
  '[Leave Type] Create Failure',
  props<{ error: string }>()
);

export const updateLeaveType = createAction(
  '[Leave Type] Update',
  props<{ dto: UpdateLeaveTypeDto }>()
);
export const updateLeaveTypeSuccess = createAction(
  '[Leave Type] Update Success',
  props<{ leaveType: LeaveTypeDto }>()
);
export const updateLeaveTypeFailure = createAction(
  '[Leave Type] Update Failure',
  props<{ error: string }>()
);

export const deleteLeaveType = createAction(
  '[Leave Type] Delete',
  props<{ id: number }>()
);
export const deleteLeaveTypeSuccess = createAction(
  '[Leave Type] Delete Success',
  props<{ id: number }>()
);
export const deleteLeaveTypeFailure = createAction(
  '[Leave Type] Delete Failure',
  props<{ error: string }>()
);
