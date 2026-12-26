import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TenderService } from '../../services/tender/tender.service';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { tenderStatusModel } from '../../models/tender-status/tender-status.model';
import { TenderRequest } from '../../models/tender/tender.model';
import { dateRangeValidator } from '../../shared/date-range.validator';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-create',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-create.html',
  styleUrl: './tender-create.css',
})
export class TenderCreate implements OnInit {

  tenderForm: FormGroup;
  statuses: tenderStatusModel[] = [];
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private tenderService: TenderService,
    private statusService: tenderStatusService,
    private router: Router
  ) {
    this.tenderForm = this.fb.group({
      reference: ['', [Validators.required, Validators.maxLength(50)]],
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      statusLabel: ['', Validators.required],
      publicationDate: [''],
      deadlineDate: [''],
      createdBy: ['']
    }, { validators: dateRangeValidator('publicationDate', 'deadlineDate') });
  }

  ngOnInit(): void {
    this.statusService.getStatuses().subscribe({
      next: (data) => (this.statuses = data),
      error: (err) => (this.error = getErrorMessage(err, 'Failed to load statuses'))
    });
  }

  createTender(): void {
    if (this.tenderForm.invalid) {
      this.tenderForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = null;

    const v = this.tenderForm.value;
    const request: TenderRequest = {
      reference: v.reference.trim(),
      title: v.title.trim(),
      description: v.description?.trim() ?? '',
      statusLabel: v.statusLabel,
      // une date vide doit partir en null (un LocalDate "" ferait échouer la désérialisation)
      publicationDate: v.publicationDate || null,
      deadlineDate: v.deadlineDate || null,
      createdBy: v.createdBy?.trim() ?? ''
    };

    this.tenderService.createTender(request).subscribe({
      next: () => this.router.navigate(['/tender']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to create tender');
        this.isSaving = false;
      }
    });
  }

  isInvalid(name: string): boolean {
    const control = this.tenderForm.get(name);
    return !!control && control.invalid && control.touched;
  }
}
