import { createFeature, createReducer, on } from '@ngrx/store';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';
import * as LeaveTypeActions from '../actions/leave-type.actions';

export interface LeaveTypeState {
  leaveTypes: LeaveTypeDto[];
  loading: boolean;
  error: string | null;
}

export const initialState: LeaveTypeState = {
  leaveTypes: [],
  loading: false,
  error: null
};

export const leaveTypeFeature = createFeature({
  name: 'leaveType',
  reducer: createReducer(
    initialState,
    on(LeaveTypeActions.loadLeaveTypes, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(LeaveTypeActions.loadLeaveTypesSuccess, (state, { leaveTypes }) => ({
      ...state,
      leaveTypes,
      loading: false,
      error: null
    })),
    on(LeaveTypeActions.loadLeaveTypesFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
    on(LeaveTypeActions.createLeaveType, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(LeaveTypeActions.createLeaveTypeSuccess, (state, { leaveType }) => ({
      ...state,
      leaveTypes: [...state.leaveTypes, leaveType],
      loading: false,
      error: null
    })),
    on(LeaveTypeActions.createLeaveTypeFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
    on(LeaveTypeActions.updateLeaveType, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(LeaveTypeActions.updateLeaveTypeSuccess, (state, { leaveType }) => ({
      ...state,
      leaveTypes: state.leaveTypes.map((item) =>
        item.id === leaveType.id ? leaveType : item
      ),
      loading: false,
      error: null
    })),
    on(LeaveTypeActions.updateLeaveTypeFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
    on(LeaveTypeActions.deleteLeaveType, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(LeaveTypeActions.deleteLeaveTypeSuccess, (state, { id }) => ({
      ...state,
      leaveTypes: state.leaveTypes.filter((item) => item.id !== id),
      loading: false,
      error: null
    })),
    on(LeaveTypeActions.deleteLeaveTypeFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    }))
  )
});

export const {
  name: leaveTypeFeatureKey,
  reducer: leaveTypeReducer,
  selectLeaveTypeState,
  selectLeaveTypes,
  selectLoading,
  selectError
} = leaveTypeFeature;
