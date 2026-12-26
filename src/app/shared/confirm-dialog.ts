import { Component, ElementRef, HostListener, effect, viewChild } from '@angular/core';
import { ConfirmService } from './confirm.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (confirm.state(); as s) {
      <div class="backdrop" (click)="confirm.answer(false)">
        <div class="dialog" role="alertdialog" aria-modal="true"
             aria-labelledby="dialog-title" aria-describedby="dialog-message" (click)="$event.stopPropagation()">
          <h2 id="dialog-title">{{ s.title }}</h2>
          <p id="dialog-message">{{ s.message }}</p>
          <div class="dialog-actions">
            <button type="button" class="btn btn-secondary" (click)="confirm.answer(false)">Cancel</button>
            <button type="button" #confirmButton class="btn btn-danger-solid" (click)="confirm.answer(true)">
              {{ s.confirmLabel ?? 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    }`,
})
export class ConfirmDialog {
  private confirmButton = viewChild<ElementRef<HTMLButtonElement>>('confirmButton');

  constructor(public confirm: ConfirmService) {
    // Place le focus sur l'action de confirmation à l'ouverture
    effect(() => {
      if (this.confirm.state()) {
        setTimeout(() => this.confirmButton()?.nativeElement.focus());
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.confirm.state()) this.confirm.answer(false);
  }
}
