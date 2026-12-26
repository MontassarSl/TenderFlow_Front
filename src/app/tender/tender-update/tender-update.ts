import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TenderService } from '../../services/tender/tender.service';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { tenderStatusModel } from '../../models/tender-status/tender-status.model';
import { TenderRequest } from '../../models/tender/tender.model';
import { dateRangeValidator } from '../../shared/date-range.validator';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-update',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-update.html',
  styleUrl: './tender-update.css',
})
export class TenderUpdate implements OnInit {

  tenderForm: FormGroup;
  tenderId!: number;
  statuses: tenderStatusModel[] = [];
  isLoading = true;
  loadFailed = false;
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tenderService: TenderService,
    private statusService: tenderStatusService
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
    this.tenderId = Number(this.route.snapshot.paramMap.get('id'));

    // On charge en parallèle le tender et la liste des statuts (pour la liste déroulante)
    forkJoin({
      tender: this.tenderService.getTenderById(this.tenderId),
      statuses: this.statusService.getStatuses()
    }).subscribe({
      next: ({ tender, statuses }) => {
        this.statuses = statuses;
        this.tenderForm.patchValue({
          reference: tender.reference,
          title: tender.title,
          description: tender.description ?? '',
          statusLabel: tender.statusLabel ?? '',
          publicationDate: tender.publicationDate ?? '',
          deadlineDate: tender.deadlineDate ?? '',
          createdBy: tender.createdBy ?? ''
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load tender');
        this.loadFailed = true;
        this.isLoading = false;
      }
    });
  }

  updateTender(): void {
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
      publicationDate: v.publicationDate || null,
      deadlineDate: v.deadlineDate || null,
      createdBy: v.createdBy?.trim() ?? ''
    };

    this.tenderService.updateTender(this.tenderId, request).subscribe({
      next: () => this.router.navigate(['/tender']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to update tender');
        this.isSaving = false;
      }
    });
  }

  isInvalid(name: string): boolean {
    const control = this.tenderForm.get(name);
    return !!control && control.invalid && control.touched;
  }
}
