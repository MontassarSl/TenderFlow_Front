import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TenderDocumentService } from '../../services/tender-document/tender-document.service';
import { TenderService } from '../../services/tender/tender.service';
import { Tender } from '../../models/tender/tender.model';
import { getErrorMessage } from '../../shared/http-error';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-tender-document-create',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Icon],
  templateUrl: './tender-document-create.html',
  styleUrl: './tender-document-create.css',
})
export class TenderDocumentCreate implements OnInit {

  documentForm: FormGroup;
  tenders: Tender[] = [];
  fileTypes = ['PDF', 'DOCX', 'XLSX', 'PPTX', 'ZIP', 'PNG', 'JPG', 'TXT'];
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private documentService: TenderDocumentService,
    private tenderService: TenderService,
    private router: Router
  ) {
    this.documentForm = this.fb.group({
      tenderId: [null, Validators.required],
      fileName: ['', [Validators.required, Validators.maxLength(255)]],
      fileType: ['', Validators.required],
      fileUrl: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.tenderService.getTenders().subscribe({
      next: (data) => (this.tenders = data),
      error: (err) => (this.error = getErrorMessage(err, 'Failed to load tenders'))
    });
  }

  createDocument(): void {
    if (this.documentForm.invalid) {
      this.documentForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = null;

    const v = this.documentForm.value;

    this.documentService.createDocument({
      tenderId: Number(v.tenderId),
      fileName: v.fileName.trim(),
      fileType: v.fileType.trim(),
      fileUrl: v.fileUrl.trim()
    }).subscribe({
      next: () => this.router.navigate(['/documents']),
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to create document');
        this.isSaving = false;
      }
    });
  }

  isInvalid(name: string): boolean {
    const control = this.documentForm.get(name);
    return !!control && control.invalid && control.touched;
  }
}
