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
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { LeaveTypeDto } from '../../../core/models/leave-type.model';

export interface LeaveTypeFormDialogData {
  leaveType?: LeaveTypeDto;
}

@Component({
  selector: 'app-leave-type-form',
  standalone: true,
  templateUrl: './leave-type-form.component.html',
  styleUrls: ['./leave-type-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule
  ]
})
export class LeaveTypeFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<LeaveTypeFormComponent>);
  data = inject<LeaveTypeFormDialogData>(MAT_DIALOG_DATA);

  ngOnInit(): void {
    this.isEdit = !!this.data.leaveType;

    this.form = this.fb.group({
      id: [this.data.leaveType?.id ?? 0],
      name: [this.data.leaveType?.name ?? '', Validators.required],
      defaultBalance: [
        this.data.leaveType?.defaultBalance ?? 0,
        [Validators.required, Validators.min(0)]
      ],
      isAccrued: [this.data.leaveType?.isAccrued ?? false],
      accrualRate: [this.data.leaveType?.accrualRate ?? null]
    });

    this.form.get('isAccrued')?.valueChanges.subscribe((isAccrued) => {
      const accrualRateControl = this.form.get('accrualRate');
      if (isAccrued) {
        accrualRateControl?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        accrualRateControl?.clearValidators();
        accrualRateControl?.setValue(null);
      }
      accrualRateControl?.updateValueAndValidity();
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
