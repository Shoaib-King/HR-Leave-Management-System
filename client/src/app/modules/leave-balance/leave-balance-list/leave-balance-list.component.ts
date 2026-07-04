import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, takeUntil } from 'rxjs';
import { LeaveBalanceDto } from '../../../core/models/leave-balance.model';
import { LeaveBalanceService } from '../../../core/services/leave-balance.service';

@Component({
  selector: 'app-leave-balance-list',
  standalone: true,
  templateUrl: './leave-balance-list.component.html',
  styleUrls: ['./leave-balance-list.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule
  ]
})
export class LeaveBalanceListComponent implements OnInit, AfterViewInit, OnDestroy {
  displayedColumns = ['employeeName', 'leaveTypeName', 'balance'];
  dataSource = new MatTableDataSource<LeaveBalanceDto>([]);
  loading = false;
  employeeFilter = '';
  private destroy$ = new Subject<void>();

  private leaveBalanceService = inject(LeaveBalanceService);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadBalances();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadBalances(): void {
    this.loading = true;

    const request$ = this.employeeFilter
      ? this.leaveBalanceService.getByEmployeeId(Number(this.employeeFilter))
      : this.leaveBalanceService.getAll();

    request$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (balances) => {
        this.dataSource.data = balances;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(this.getErrorMessage(error), 'Close', { duration: 5000 });
      }
    });
  }

  applyEmployeeFilter(): void {
    this.loadBalances();
  }

  clearFilter(): void {
    this.employeeFilter = '';
    this.loadBalances();
  }

  private getErrorMessage(error: { error?: string; message?: string }): string {
    if (typeof error.error === 'string') {
      return error.error;
    }
    return error.message ?? 'Failed to load leave balances';
  }
}
