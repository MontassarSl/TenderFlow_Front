import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TenderDocument } from '../../models/tender-document/tender-document.model';
import { TenderDocumentService } from '../../services/tender-document/tender-document.service';
import { getErrorMessage } from '../../shared/http-error';
import { ConfirmService } from '../../shared/confirm.service';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-document-list',
  imports: [CommonModule, RouterModule, Icon],
  templateUrl: './tender-document-list.html',
  styleUrl: './tender-document-list.css',
})
export class TenderDocumentList implements OnInit {

  documents: TenderDocument[] = [];
  isLoading = true;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(
    private documentService: TenderDocumentService,
    private router: Router,
    private confirm: ConfirmService
  ) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.isLoading = true;
    this.error = null;

    this.documentService.getDocuments().subscribe({
      next: (data) => {
        this.documents = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load documents');
        this.isLoading = false;
      }
    });
  }

  editDocument(id: number): void {
    this.router.navigate([`/documents/edit/${id}`]);
  }

  async deleteDocument(document: TenderDocument): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: 'Delete this document?',
      message: `"${document.fileName}" will be removed from its tender.`,
      confirmLabel: 'Delete document'
    });
    if (!confirmed) {
      return;
    }
    this.error = null;
    this.successMessage = null;

    this.documentService.deleteDocument(document.id).subscribe({
      next: () => {
        this.successMessage = `Document "${document.fileName}" deleted.`;
        this.loadDocuments();
      },
      error: (err) => (this.error = getErrorMessage(err, 'Failed to delete document'))
    });
  }

  typeClass(fileType: string | null): string {
    const t = (fileType ?? '').toLowerCase();
    if (t.includes('pdf')) return 'ftype-pdf';
    if (t.includes('doc')) return 'ftype-doc';
    if (t.includes('xls') || t.includes('csv')) return 'ftype-xls';
    return '';
  }
}
