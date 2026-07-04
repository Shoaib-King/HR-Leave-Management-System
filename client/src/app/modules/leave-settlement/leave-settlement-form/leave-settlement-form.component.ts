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
import { MatButtonModule } from '@angular/material/button';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';

export interface LeaveSettlementFormDialogData {
  employees: { employeeId: number; employeeName: string }[];
  leaveTypes: LeaveTypeDto[];
}

@Component({
  selector: 'app-leave-settlement-form',
  standalone: true,
  templateUrl: './leave-settlement-form.component.html',
  styleUrls: ['./leave-settlement-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ]
})
export class LeaveSettlementFormComponent implements OnInit {
  form!: FormGroup;

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<LeaveSettlementFormComponent>);
  data = inject<LeaveSettlementFormDialogData>(MAT_DIALOG_DATA);

  ngOnInit(): void {
    this.form = this.fb.group({
      employeeId: [null, Validators.required],
      leaveTypeId: [null, Validators.required],
      adjustment: [0, [Validators.required]],
      remarks: ['', Validators.required]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.form.getRawValue());
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
