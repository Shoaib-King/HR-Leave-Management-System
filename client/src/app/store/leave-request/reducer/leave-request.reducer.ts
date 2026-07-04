import { createFeature, createReducer, on } from '@ngrx/store';
import { LeaveRequestDto } from '../../../core/models/leave-request.model';
import * as LeaveRequestActions from '../actions/leave-request.actions';

export interface LeaveRequestState {
  leaveRequests: LeaveRequestDto[];
  loading: boolean;
  error: string | null;
}

export const initialState: LeaveRequestState = {
  leaveRequests: [],
  loading: false,
  error: null
};

export const leaveRequestFeature = createFeature({
  name: 'leaveRequest',
  reducer: createReducer(
    initialState,
    on(LeaveRequestActions.loadLeaveRequests, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(LeaveRequestActions.loadLeaveRequestsSuccess, (state, { leaveRequests }) => ({
      ...state,
      leaveRequests,
      loading: false,
      error: null
    })),
    on(LeaveRequestActions.loadLeaveRequestsFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
    on(
      LeaveRequestActions.createLeaveRequest,
      LeaveRequestActions.updateLeaveRequest,
      LeaveRequestActions.deleteLeaveRequest,
      LeaveRequestActions.approveLeaveRequest,
      LeaveRequestActions.rejectLeaveRequest,
      (state) => ({
        ...state,
        loading: true,
        error: null
      })
    ),
    on(LeaveRequestActions.createLeaveRequestSuccess, (state, { leaveRequest }) => ({
      ...state,
      leaveRequests: [...state.leaveRequests, leaveRequest],
      loading: false,
      error: null
    })),
    on(LeaveRequestActions.deleteLeaveRequestSuccess, (state, { id }) => ({
      ...state,
      leaveRequests: state.leaveRequests.filter((item) => item.id !== id),
      loading: false,
      error: null
    })),
    on(
      LeaveRequestActions.createLeaveRequestFailure,
      LeaveRequestActions.updateLeaveRequestFailure,
      LeaveRequestActions.deleteLeaveRequestFailure,
      LeaveRequestActions.approveLeaveRequestFailure,
      LeaveRequestActions.rejectLeaveRequestFailure,
      (state, { error }) => ({
        ...state,
        loading: false,
        error
      })
    )
  )
});

export const {
  name: leaveRequestFeatureKey,
  reducer: leaveRequestReducer,
  selectLeaveRequests,
  selectLoading,
  selectError
} = leaveRequestFeature;
