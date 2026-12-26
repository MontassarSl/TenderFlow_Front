import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TenderDocumentService } from '../../services/tender-document/tender-document.service';
import { TenderService } from '../../services/tender/tender.service';
import { Tender } from '../../models/tender/tender.model';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-document-update',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-document-update.html',
  styleUrl: './tender-document-update.css',
})
export class TenderDocumentUpdate implements OnInit {

  documentForm: FormGroup;
  documentId!: number;
  tenders: Tender[] = [];
  fileTypes = ['PDF', 'DOCX', 'XLSX', 'PPTX', 'ZIP', 'PNG', 'JPG', 'TXT'];
  isLoading = true;
  loadFailed = false;
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private documentService: TenderDocumentService,
    private tenderService: TenderService
  ) {
    this.documentForm = this.fb.group({
      tenderId: [null, Validators.required],
      fileName: ['', [Validators.required, Validators.maxLength(255)]],
      fileType: ['', Validators.required],
      fileUrl: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.documentId = Number(this.route.snapshot.paramMap.get('id'));

    forkJoin({
      document: this.documentService.getDocumentById(this.documentId),
      tenders: this.tenderService.getTenders()
    }).subscribe({
      next: ({ document, tenders }) => {
        this.tenders = tenders;
        this.documentForm.patchValue({
          // tenderId n'est pas encore renvoyé par le backend : si absent, l'utilisateur le re-sélectionne
          tenderId: document.tenderId ?? null,
          fileName: document.fileName,
          fileType: document.fileType,
          fileUrl: document.fileUrl
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load document');
        this.loadFailed = true;
        this.isLoading = false;
      }
    });
  }

  updateDocument(): void {
    if (this.documentForm.invalid) {
      this.documentForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = null;

    const v = this.documentForm.value;

    this.documentService.updateDocument(this.documentId, {
      tenderId: Number(v.tenderId),
      fileName: v.fileName.trim(),
      fileType: v.fileType.trim(),
      fileUrl: v.fileUrl.trim()
    }).subscribe({
      next: () => this.router.navigate(['/documents']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to update document');
        this.isSaving = false;
      }
    });
  }

  isInvalid(name: string): boolean {
    const control = this.documentForm.get(name);
    return !!control && control.invalid && control.touched;
  }
}
