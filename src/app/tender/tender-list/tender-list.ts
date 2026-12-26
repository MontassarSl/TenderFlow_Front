import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { Tender } from '../../models/tender/tender.model';
import { tenderStatusModel } from '../../models/tender-status/tender-status.model';
import { TenderService } from '../../services/tender/tender.service';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { getErrorMessage } from '../../shared/http-error';
import { ConfirmService } from '../../shared/confirm.service';
import { Icon } from '../../shared/icon';
import { Tone, statusTone } from '../../shared/status-tone';
import { DeadlineInfo, deadlineInfo } from '../../shared/deadline';

type SearchMode = 'title' | 'date' | 'createdBy';

@Component({
  selector: 'app-tender-list',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-list.html',
  styleUrl: './tender-list.css',
})
export class TenderList implements OnInit {

  tenders: Tender[] = [];
  statuses: tenderStatusModel[] = [];
  isLoading = true;
  error: string | null = null;
  successMessage: string | null = null;
  searchForm: FormGroup;

  constructor(
    private tenderService: TenderService,
    private statusService: tenderStatusService,
    private router: Router,
    private fb: FormBuilder,
    private confirm: ConfirmService
  ) {
    this.searchForm = this.fb.group({
      mode: ['title' as SearchMode],
      title: [''],
      status: [''],
      start: [''],
      end: [''],
      createdBy: ['']
    });
  }

  ngOnInit(): void {
    this.loadTenders();
    // Les statuts alimentent la liste déroulante du filtre
    this.statusService.getStatuses().subscribe({
      next: (data) => (this.statuses = data),
      error: () => (this.statuses = [])
    });
  }

  get mode(): SearchMode {
    return this.searchForm.value.mode;
  }

  loadTenders(): void {
    this.run(this.tenderService.getTenders());
  }

  search(): void {
    const { title, status, start, end, createdBy } = this.searchForm.value;

    switch (this.mode) {
      case 'title':
        if (!title?.trim() && !status) {
          this.loadTenders(); // aucun critère : on recharge tout (le backend refuse title ET status vides)
          return;
        }
        this.run(this.tenderService.searchByTitleAndStatus(title?.trim() ?? '', status));
        break;

      case 'date':
        if (!start || !end) {
          this.error = 'Please select both a start date and an end date.';
          return;
        }
        if (end < start) {
          this.error = 'The end date must not be before the start date.';
          return;
        }
        this.run(this.tenderService.searchByPublicationDate(start, end));
        break;

      case 'createdBy':
        if (!createdBy?.trim()) {
          this.error = 'Please enter who created the tender.';
          return;
        }
        this.run(this.tenderService.searchByCreatedBy(createdBy.trim()));
        break;
    }
  }

  resetSearch(): void {
    this.searchForm.reset({ mode: 'title', title: '', status: '', start: '', end: '', createdBy: '' });
    this.loadTenders();
  }

  private run(request: Observable<Tender[]>): void {
    this.isLoading = true;
    this.error = null;

    request.subscribe({
      next: (data) => {
        this.tenders = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load tenders');
        this.isLoading = false;
      }
    });
  }

  editTender(id: number): void {
    this.router.navigate([`/tender/edit/${id}`]);
  }

  async deleteTender(tender: Tender): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: 'Delete this tender?',
      message: `"${tender.reference}" and all its documents will be permanently removed.`,
      confirmLabel: 'Delete tender'
    });
    if (!confirmed) {
      return;
    }
    this.error = null;
    this.successMessage = null;

    this.tenderService.deleteTender(tender.id).subscribe({
      next: () => {
        this.successMessage = `Tender "${tender.reference}" deleted.`;
        this.loadTenders();
      },
      error: (err) => (this.error = getErrorMessage(err, 'Failed to delete tender'))
    });
  }

  tone(label: string | null): Tone {
    return statusTone(label);
  }

  deadline(tender: Tender): DeadlineInfo {
    // Une échéance n'est pertinente que pour un tender encore actif
    const info = deadlineInfo(tender.deadlineDate);
    const tone = statusTone(tender.statusLabel);
    return tone === 'closed' || tone === 'award' ? { label: '', tone: 'none' } : info;
  }
}
