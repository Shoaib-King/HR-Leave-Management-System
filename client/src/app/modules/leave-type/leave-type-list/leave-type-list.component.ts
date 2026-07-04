import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, takeUntil } from 'rxjs';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';
import {
  createLeaveType,
  deleteLeaveType,
  loadLeaveTypes,
  updateLeaveType
} from '../../../store/leave-type/actions/leave-type.actions';
import {
  selectLeaveTypeLoading,
  selectLeaveTypes
} from '../../../store/leave-type/selectors/leave-type.selectors';
import {
  LeaveTypeFormComponent,
  LeaveTypeFormDialogData
} from '../leave-type-form/leave-type-form.component';

@Component({
  selector: 'app-leave-type-list',
  standalone: true,
  templateUrl: './leave-type-list.component.html',
  styleUrls: ['./leave-type-list.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    LeaveTypeFormComponent
  ]
})
export class LeaveTypeListComponent implements OnInit, AfterViewInit, OnDestroy {
  displayedColumns = ['name', 'defaultBalance', 'isAccrued', 'accrualRate', 'actions'];
  dataSource = new MatTableDataSource<LeaveTypeDto>([]);
  loading = false;
  searchTerm = '';
  private destroy$ = new Subject<void>();

  private store = inject(Store);
  private dialog = inject(MatDialog);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.store.dispatch(loadLeaveTypes());

    this.store
      .select(selectLeaveTypes)
      .pipe(takeUntil(this.destroy$))
      .subscribe((leaveTypes) => {
        this.dataSource.data = leaveTypes;
        this.applyFilter();
      });

    this.store
      .select(selectLeaveTypeLoading)
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading) => (this.loading = loading));
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  applyFilter(): void {
    this.dataSource.filter = this.searchTerm.trim().toLowerCase();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(LeaveTypeFormComponent, {
      width: '480px',
      data: {} as LeaveTypeFormDialogData
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(
          createLeaveType({
            dto: {
              name: result.name,
              defaultBalance: result.defaultBalance,
              isAccrued: result.isAccrued,
              accrualRate: result.accrualRate
            }
          })
        );
      }
    });
  }

  openEditDialog(leaveType: LeaveTypeDto): void {
    const dialogRef = this.dialog.open(LeaveTypeFormComponent, {
      width: '480px',
      data: { leaveType } as LeaveTypeFormDialogData
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(
          updateLeaveType({
            dto: {
              id: result.id,
              name: result.name,
              defaultBalance: result.defaultBalance,
              isAccrued: result.isAccrued,
              accrualRate: result.accrualRate
            }
          })
        );
      }
    });
  }

  deleteLeaveType(id: number): void {
    if (confirm('Are you sure you want to delete this leave type?')) {
      this.store.dispatch(deleteLeaveType({ id }));
    }
  }
}
