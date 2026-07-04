import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import { LeaveTypeService } from '../../../core/services/leave-type.service';
import * as LeaveTypeActions from '../actions/leave-type.actions';

@Injectable()
export class LeaveTypeEffects {
  private actions$ = inject(Actions);
  private leaveTypeService = inject(LeaveTypeService);
  private snackBar = inject(MatSnackBar);

  loadLeaveTypes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveTypeActions.loadLeaveTypes),
      mergeMap(() =>
        this.leaveTypeService.getAll().pipe(
          map((leaveTypes) => LeaveTypeActions.loadLeaveTypesSuccess({ leaveTypes })),
          catchError((error) =>
            of(LeaveTypeActions.loadLeaveTypesFailure({ error: this.getErrorMessage(error) }))
          )
        )
      )
    )
  );

  createLeaveType$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveTypeActions.createLeaveType),
      mergeMap(({ dto }) =>
        this.leaveTypeService.create(dto).pipe(
          map((leaveType) => LeaveTypeActions.createLeaveTypeSuccess({ leaveType })),
          catchError((error) =>
            of(LeaveTypeActions.createLeaveTypeFailure({ error: this.getErrorMessage(error) }))
          )
        )
      )
    )
  );

  updateLeaveType$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveTypeActions.updateLeaveType),
      mergeMap(({ dto }) =>
        this.leaveTypeService.update(dto).pipe(
          map((leaveType) => LeaveTypeActions.updateLeaveTypeSuccess({ leaveType })),
          catchError((error) =>
            of(LeaveTypeActions.updateLeaveTypeFailure({ error: this.getErrorMessage(error) }))
          )
        )
      )
    )
  );

  deleteLeaveType$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeaveTypeActions.deleteLeaveType),
      mergeMap(({ id }) =>
        this.leaveTypeService.delete(id).pipe(
          map(() => LeaveTypeActions.deleteLeaveTypeSuccess({ id })),
          catchError((error) =>
            of(LeaveTypeActions.deleteLeaveTypeFailure({ error: this.getErrorMessage(error) }))
          )
        )
      )
    )
  );

  successMessages$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          LeaveTypeActions.createLeaveTypeSuccess,
          LeaveTypeActions.updateLeaveTypeSuccess,
          LeaveTypeActions.deleteLeaveTypeSuccess
        ),
        tap(() => this.snackBar.open('Leave type saved successfully', 'Close', { duration: 3000 }))
      ),
    { dispatch: false }
  );

  failureMessages$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          LeaveTypeActions.loadLeaveTypesFailure,
          LeaveTypeActions.createLeaveTypeFailure,
          LeaveTypeActions.updateLeaveTypeFailure,
          LeaveTypeActions.deleteLeaveTypeFailure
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
