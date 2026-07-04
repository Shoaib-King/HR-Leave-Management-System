import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, takeUntil } from 'rxjs';
import { LeaveSettlementDto } from '../../../core/models/leave-settlement.model';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';
import { LeaveBalanceService } from '../../../core/services/leave-balance.service';
import { LeaveSettlementService } from '../../../core/services/leave-settlement.service';
import { LeaveTypeService } from '../../../core/services/leave-type.service';
import {
  LeaveSettlementFormComponent,
  LeaveSettlementFormDialogData
} from '../leave-settlement-form/leave-settlement-form.component';

@Component({
  selector: 'app-leave-settlement-list',
  standalone: true,
  templateUrl: './leave-settlement-list.component.html',
  styleUrls: ['./leave-settlement-list.component.scss'],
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
    LeaveSettlementFormComponent
  ]
})
export class LeaveSettlementListComponent implements OnInit, AfterViewInit, OnDestroy {
  displayedColumns = ['employeeId', 'leaveTypeId', 'adjustment', 'remarks', 'createdDate'];
  dataSource = new MatTableDataSource<LeaveSettlementDto>([]);
  loading = false;
  employees: { employeeId: number; employeeName: string }[] = [];
  leaveTypes: LeaveTypeDto[] = [];
  private destroy$ = new Subject<void>();

  private leaveSettlementService = inject(LeaveSettlementService);
  private leaveBalanceService = inject(LeaveBalanceService);
  private leaveTypeService = inject(LeaveTypeService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadSettlements();
    this.loadFormData();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadSettlements(): void {
    this.loading = true;

    this.leaveSettlementService.getAll().pipe(takeUntil(this.destroy$)).subscribe({
      next: (settlements) => {
        this.dataSource.data = settlements;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(this.getErrorMessage(error), 'Close', { duration: 5000 });
      }
    });
  }

  loadFormData(): void {
    this.leaveTypeService
      .getAll()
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

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(LeaveSettlementFormComponent, {
      width: '520px',
      data: {
        employees: this.employees,
        leaveTypes: this.leaveTypes
      } as LeaveSettlementFormDialogData
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.leaveSettlementService.create(result).subscribe({
          next: () => {
            this.snackBar.open('Settlement created successfully', 'Close', { duration: 3000 });
            this.loadSettlements();
          },
          error: (error) => {
            this.snackBar.open(this.getErrorMessage(error), 'Close', { duration: 5000 });
          }
        });
      }
    });
  }

  getLeaveTypeName(id: number): string {
    return this.leaveTypes.find((leaveType) => leaveType.id === id)?.name ?? id.toString();
  }

  getEmployeeName(id: number): string {
    return this.employees.find((employee) => employee.employeeId === id)?.employeeName ?? id.toString();
  }

  private getErrorMessage(error: { error?: string; message?: string }): string {
    if (typeof error.error === 'string') {
      return error.error;
    }
    return error.message ?? 'An unexpected error occurred';
  }
}
