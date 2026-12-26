import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { tenderStatusService } from '../../services/tender-status/status.service';
import { tenderStatusModel } from '../../models/tender-status/tender-status.model';
import { getErrorMessage } from '../../shared/http-error';
import { ConfirmService } from '../../shared/confirm.service';
import { Icon } from '../../shared/icon';
import { Tone, statusTone } from '../../shared/status-tone';

@Component({
  selector: 'app-tender-status-list',
  standalone: true,
  imports: [CommonModule, RouterModule, Icon],
  templateUrl: './tender-status-list.html',
  styleUrl: './tender-status-list.css',
})
export class TenderStatusList implements OnInit {

  isLoading: boolean = true;
  error: string | null = null;
  successMessage: string | null = null;
  tenderStatusList: tenderStatusModel[] = [];

  constructor(
    private tenderStatusService: tenderStatusService,
    private router: Router,
    private confirm: ConfirmService
  ) {}

  ngOnInit(): void {
    this.getStatus();
  }

  getStatus() {
    this.isLoading = true;
    this.error = null;

    this.tenderStatusService.getStatuses().subscribe({
      next: (data) => {
        this.tenderStatusList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = getErrorMessage(err, 'Failed to load statuses');
        this.isLoading = false;
      }
    });
  }

  async deleteStatus(status: tenderStatusModel) {
    const confirmed = await this.confirm.ask({
      title: 'Delete this status?',
      message: `"${status.name}" will be removed. A status that is still used by a tender cannot be deleted.`,
      confirmLabel: 'Delete status'
    });
    if (!confirmed) {
      return;
    }
    this.error = null;
    this.successMessage = null;

    this.tenderStatusService.deleteStatus(status.id!).subscribe({
      next: () => {
        this.successMessage = `Status "${status.name}" deleted.`;
        this.getStatus();
      },
      error: (err) => {
        // Le backend renvoie 409 si le status est encore utilisé par un tender
        this.error = getErrorMessage(err, 'Failed to delete status');
      }
    });
  }

  editStatus(id: number) {
    this.router.navigate([`/status/edit/${id}`]);
  }

  tone(name: string): Tone {
    return statusTone(name);
  }
}
