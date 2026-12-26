import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-status-create',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-status-create.html',
  styleUrl: './tender-status-create.css',
})
export class TenderStatusCreate {

  statusForm: FormGroup;
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private tenderStatusService: tenderStatusService,
    private router: Router
  ) {
    this.statusForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  createStatus(): void {
    if (this.statusForm.invalid) {
      this.statusForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = null;

    const name = (this.statusForm.value.name as string).trim();

    this.tenderStatusService.createStatus({ name }).subscribe({
      next: () => this.router.navigate(['/status']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to create status');
        this.isSaving = false;
      }
    });
  }
}
