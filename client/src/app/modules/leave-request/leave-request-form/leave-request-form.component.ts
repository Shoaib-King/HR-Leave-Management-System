import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { LeaveRequestDto } from '../../../core/models/leave-request.model';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';

export interface LeaveRequestFormDialogData {
  leaveRequest?: LeaveRequestDto;
  employees: { employeeId: number; employeeName: string }[];
  leaveTypes: LeaveTypeDto[];
}

@Component({
  selector: 'app-leave-request-form',
  standalone: true,
  templateUrl: './leave-request-form.component.html',
  styleUrls: ['./leave-request-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule
  ]
})
export class LeaveRequestFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<LeaveRequestFormComponent>);
  data = inject<LeaveRequestFormDialogData>(MAT_DIALOG_DATA);

  ngOnInit(): void {
    this.isEdit = !!this.data.leaveRequest;

    this.form = this.fb.group({
      id: [this.data.leaveRequest?.id ?? 0],
      employeeId: [
        { value: this.data.leaveRequest?.employeeId ?? null, disabled: this.isEdit },
        Validators.required
      ],
      leaveTypeId: [this.data.leaveRequest?.leaveTypeId ?? null, Validators.required],
      startDate: [
        this.data.leaveRequest ? new Date(this.data.leaveRequest.startDate) : null,
        Validators.required
      ],
      endDate: [
        this.data.leaveRequest ? new Date(this.data.leaveRequest.endDate) : null,
        Validators.required
      ],
      reason: [this.data.leaveRequest?.reason ?? '', Validators.required]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const startDate = raw.startDate as Date;
    const endDate = raw.endDate as Date;

    if (startDate > endDate) {
      this.form.get('endDate')?.setErrors({ dateRange: true });
      return;
    }

    this.dialogRef.close({
      ...raw,
      startDate: this.toIsoDate(startDate),
      endDate: this.toIsoDate(endDate)
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  private toIsoDate(date: Date): string {
    return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())).toISOString();
  }
}
