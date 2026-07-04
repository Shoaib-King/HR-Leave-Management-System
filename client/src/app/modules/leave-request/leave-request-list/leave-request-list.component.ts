import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, takeUntil } from 'rxjs';
import { LeaveBalanceService } from '../../../core/services/leave-balance.service';
import { LeaveRequestDto } from '../../../core/models/leave-request.model';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';
import {
  approveLeaveRequest,
  createLeaveRequest,
  deleteLeaveRequest,
  loadLeaveRequests,
  rejectLeaveRequest,
  updateLeaveRequest
} from '../../../store/leave-request/actions/leave-request.actions';
import {
  selectLeaveRequestLoading,
  selectLeaveRequests
} from '../../../store/leave-request/selectors/leave-request.selectors';
import { selectLeaveTypes } from '../../../store/leave-type/selectors/leave-type.selectors';
import { loadLeaveTypes } from '../../../store/leave-type/actions/leave-type.actions';
import {
  LeaveRequestFormComponent,
  LeaveRequestFormDialogData
} from '../leave-request-form/leave-request-form.component';
import { RejectDialogComponent } from '../reject-dialog/reject-dialog.component';

@Component({
  selector: 'app-leave-request-list',
  standalone: true,
  templateUrl: './leave-request-list.component.html',
  styleUrls: ['./leave-request-list.component.scss'],
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    LeaveRequestFormComponent,
    RejectDialogComponent
  ]
})
export class LeaveRequestListComponent implements OnInit, AfterViewInit, OnDestroy {
  displayedColumns = [
    'employeeName',
    'leaveTypeName',
    'startDate',
    'endDate',
    'daysRequested',
    'status',
    'reason',
    'rejectReason',
    'actions'
  ];
  dataSource = new MatTableDataSource<LeaveRequestDto>([]);
  loading = false;
  leaveTypes: LeaveTypeDto[] = [];
  employees: { employeeId: number; employeeName: string }[] = [];
  private destroy$ = new Subject<void>();

  private store = inject(Store);
  private dialog = inject(MatDialog);
  private leaveBalanceService = inject(LeaveBalanceService);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.store.dispatch(loadLeaveRequests());
    this.store.dispatch(loadLeaveTypes());

    this.store
      .select(selectLeaveRequests)
      .pipe(takeUntil(this.destroy$))
      .subscribe((leaveRequests) => {
        this.dataSource.data = leaveRequests;
      });

    this.store
      .select(selectLeaveRequestLoading)
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading) => (this.loading = loading));

    this.store
      .select(selectLeaveTypes)
      .pipe(takeUntil(this.destroy$))
      .subscribe((leaveTypes) => (this.leaveTypes = leaveTypes));

    this.leaveBalanceService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe((balances) => {
        const map = new Map<number, string>();
        balances.forEach((balance) => map.set(balance.employeeId, balance.employeeName));
        this.employees = Array.from(map.entries()).map(([employeeId, employeeName]) => ({
          employeeId,
          employeeName
        }));
      });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(LeaveRequestFormComponent, {
      width: '520px',
      data: {
        employees: this.employees,
        leaveTypes: this.leaveTypes
      } as LeaveRequestFormDialogData
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(
          createLeaveRequest({
            dto: {
              employeeId: result.employeeId,
              leaveTypeId: result.leaveTypeId,
              startDate: result.startDate,
              endDate: result.endDate,
              reason: result.reason
            }
          })
        );
      }
    });
  }

  openEditDialog(leaveRequest: LeaveRequestDto): void {
    if (leaveRequest.status !== 'Pending') {
      this.snackBar.open('Only pending leave requests can be edited', 'Close', {
        duration: 3000
      });
      return;
    }

    const dialogRef = this.dialog.open(LeaveRequestFormComponent, {
      width: '520px',
      data: {
        leaveRequest,
        employees: this.employees,
        leaveTypes: this.leaveTypes
      } as LeaveRequestFormDialogData
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(
          updateLeaveRequest({
            dto: {
              id: result.id,
              leaveTypeId: result.leaveTypeId,
              startDate: result.startDate,
              endDate: result.endDate,
              reason: result.reason
            }
          })
        );
      }
    });
  }

  deleteLeaveRequest(id: number): void {
    if (confirm('Are you sure you want to delete this leave request?')) {
      this.store.dispatch(deleteLeaveRequest({ id }));
    }
  }

  approve(id: number): void {
    this.store.dispatch(approveLeaveRequest({ id }));
  }

  openRejectDialog(id: number): void {
    const dialogRef = this.dialog.open(RejectDialogComponent, {
      width: '480px'
    });

    dialogRef.afterClosed().subscribe((rejectReason) => {
      if (rejectReason) {
        this.store.dispatch(rejectLeaveRequest({ id, rejectReason }));
      }
    });
  }
}
