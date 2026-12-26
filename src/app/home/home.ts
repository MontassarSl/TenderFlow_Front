import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { StatusDocumentCount, Tender } from '../models/tender/tender.model';
import { TenderService } from '../services/tender/tender.service';
import { TenderDocumentService } from '../services/tender-document/tender-document.service';
import { Icon } from '../shared/icon';
import { Tone, isActiveTone, statusTone } from '../shared/status-tone';
import { DeadlineInfo, daysUntil, deadlineInfo } from '../shared/deadline';

interface PipelineRow {
  name: string;
  tone: Tone;
  tenders: number;
  documents: number | null;
  share: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, Icon],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  isLoading = true;
  loadError: string | null = null;

  totalTenders = 0;
  dueSoon = 0;
  pastDeadline = 0;
  documentsCount: number | null = null; // null = non disponible (affiché « — »)
  pipeline: PipelineRow[] = [];
  upcoming: Tender[] = [];

  constructor(
    private tenderService: TenderService,
    private documentService: TenderDocumentService
  ) {}

  ngOnInit(): void {
    // Chaque appel est indépendant : si l'un échoue, le reste de la page s'affiche quand même
    forkJoin({
      tenders: this.tenderService.getTenders().pipe(catchError(() => of(null))),
      documents: this.documentService.getDocuments().pipe(catchError(() => of(null))),
      byStatus: this.tenderService.getDocumentCountByStatus().pipe(catchError(() => of(null)))
    }).subscribe(({ tenders, documents, byStatus }) => {
      this.isLoading = false;

      if (!tenders) {
        this.loadError = 'The overview could not be loaded. Check that the backend is running on port 8081.';
        return;
      }
      this.documentsCount = documents ? documents.length : null;
      this.compute(tenders, byStatus);
    });
  }

  private compute(tenders: Tender[], byStatus: StatusDocumentCount[] | null): void {
    this.totalTenders = tenders.length;

    const active = tenders.filter(t => t.deadlineDate && isActiveTone(statusTone(t.statusLabel)));
    this.dueSoon = active.filter(t => { const n = daysUntil(t.deadlineDate!); return n >= 0 && n <= 30; }).length;
    this.pastDeadline = active.filter(t => daysUntil(t.deadlineDate!) < 0).length;

    this.upcoming = active
      .filter(t => daysUntil(t.deadlineDate!) >= 0)
      .sort((a, b) => a.deadlineDate!.localeCompare(b.deadlineDate!))
      .slice(0, 6);

    const docsByName = new Map((byStatus ?? []).map(r => [r.statusName, r.documentCount]));
    const counts = new Map<string, number>();
    tenders.forEach(t => counts.set(t.statusLabel ?? 'No status', (counts.get(t.statusLabel ?? 'No status') ?? 0) + 1));

    this.pipeline = [...counts.entries()]
      .map(([name, n]) => ({
        name,
        tone: statusTone(name),
        tenders: n,
        documents: byStatus ? (docsByName.get(name) ?? 0) : null,
        share: (n / tenders.length) * 100
      }))
      .sort((a, b) => b.tenders - a.tenders);
  }

  deadline(tender: Tender): DeadlineInfo {
    return deadlineInfo(tender.deadlineDate);
  }

  tone(label: string | null): Tone {
    return statusTone(label);
  }
}
