import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-status-update',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-status-update.html',
  styleUrl: './tender-status-update.css',
})
export class TenderStatusUpdate implements OnInit {

  statusForm: FormGroup;
  statusId!: number;
  isLoading = true;
  loadFailed = false;
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tenderStatusService: tenderStatusService
  ) {
    this.statusForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  ngOnInit(): void {
    this.statusId = Number(this.route.snapshot.paramMap.get('id'));

    this.tenderStatusService.getStatusById(this.statusId).subscribe({
      next: (status) => {
        this.statusForm.patchValue({ name: status.name });
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load status');
        this.loadFailed = true;
        this.isLoading = false;
      }
    });
  }

  updateStatus(): void {
    if (this.statusForm.invalid) {
      this.statusForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = null;

    const name = (this.statusForm.value.name as string).trim();

    this.tenderStatusService.updateStatus(this.statusId, { name }).subscribe({
      next: () => this.router.navigate(['/status']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to update status');
        this.isSaving = false;
      }
    });
  }
}
