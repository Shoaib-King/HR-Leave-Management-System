import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, map, mergeMap, of, switchMap, tap } from 'rxjs';
import { LeaveRequestService } from '../../../core/services/leave-request.service';
import * as LeaveRequestActions from '../actions/leave-request.actions';

@Injectable()
export class LeaveRequestEffects {
  private actions$ = inject(Actions);
  private leaveRequestService = inject(LeaveRequestService);
  private snackBar = inject(MatSnackBar);

  loadLeaveRequests$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.loadLeaveRequests),
      mergeMap(() =>
        this.leaveRequestService.getAll().pipe(
          map((leaveRequests) =>
            LeaveRequestActions.loadLeaveRequestsSuccess({ leaveRequests })
          ),
          catchError((error) =>
            of(
              LeaveRequestActions.loadLeaveRequestsFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  createLeaveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.createLeaveRequest),
      mergeMap(({ dto }) =>
        this.leaveRequestService.create(dto).pipe(
          map((leaveRequest) =>
            LeaveRequestActions.createLeaveRequestSuccess({ leaveRequest })
          ),
          catchError((error) =>
            of(
              LeaveRequestActions.createLeaveRequestFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  updateLeaveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.updateLeaveRequest),
      mergeMap(({ dto }) =>
        this.leaveRequestService.update(dto).pipe(
          tap(() =>
            this.snackBar.open('Leave request updated successfully', 'Close', { duration: 3000 })
          ),
          switchMap(() =>
            this.leaveRequestService.getAll().pipe(
              map((leaveRequests) =>
                LeaveRequestActions.loadLeaveRequestsSuccess({ leaveRequests })
              )
            )
          ),
          catchError((error) =>
            of(
              LeaveRequestActions.updateLeaveRequestFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  deleteLeaveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.deleteLeaveRequest),
      mergeMap(({ id }) =>
        this.leaveRequestService.delete(id).pipe(
          map(() => LeaveRequestActions.deleteLeaveRequestSuccess({ id })),
          catchError((error) =>
            of(
              LeaveRequestActions.deleteLeaveRequestFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  approveLeaveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.approveLeaveRequest),
      mergeMap(({ id }) =>
        this.leaveRequestService.approve(id).pipe(
          tap(() =>
            this.snackBar.open('Leave request approved', 'Close', { duration: 3000 })
          ),
          switchMap(() =>
            this.leaveRequestService.getAll().pipe(
              map((leaveRequests) =>
                LeaveRequestActions.loadLeaveRequestsSuccess({ leaveRequests })
              )
            )
          ),
          catchError((error) =>
            of(
              LeaveRequestActions.approveLeaveRequestFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  rejectLeaveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveRequestActions.rejectLeaveRequest),
      mergeMap(({ id, rejectReason }) =>
        this.leaveRequestService.reject(id, { rejectReason }).pipe(
          tap(() =>
            this.snackBar.open('Leave request rejected', 'Close', { duration: 3000 })
          ),
          switchMap(() =>
            this.leaveRequestService.getAll().pipe(
              map((leaveRequests) =>
                LeaveRequestActions.loadLeaveRequestsSuccess({ leaveRequests })
              )
            )
          ),
          catchError((error) =>
            of(
              LeaveRequestActions.rejectLeaveRequestFailure({
                error: this.getErrorMessage(error)
              })
            )
          )
        )
      )
    )
  );

  createSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(LeaveRequestActions.createLeaveRequestSuccess),
        tap(() =>
          this.snackBar.open('Leave request created successfully', 'Close', {
            duration: 3000
          })
        )
      ),
    { dispatch: false }
  );

  deleteSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(LeaveRequestActions.deleteLeaveRequestSuccess),
        tap(() =>
          this.snackBar.open('Leave request deleted successfully', 'Close', {
            duration: 3000
          })
        )
      ),
    { dispatch: false }
  );

  failureMessages$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          LeaveRequestActions.loadLeaveRequestsFailure,
          LeaveRequestActions.createLeaveRequestFailure,
          LeaveRequestActions.updateLeaveRequestFailure,
          LeaveRequestActions.deleteLeaveRequestFailure,
          LeaveRequestActions.approveLeaveRequestFailure,
          LeaveRequestActions.rejectLeaveRequestFailure
        ),
        tap(({ error }) => this.snackBar.open(error, 'Close', { duration: 5000 }))
      ),
    { dispatch: false }
  );

  private getErrorMessage(error: { error?: string | { title?: string }; message?: string }): string {
    if (typeof error.error === 'string') {
      return error.error;
    }
    if (error.error?.title) {
      return error.error.title;
    }
    return error.message ?? 'An unexpected error occurred';
  }
}
