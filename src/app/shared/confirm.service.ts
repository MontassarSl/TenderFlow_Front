import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
}

interface ConfirmState extends ConfirmOptions {
  resolve: (value: boolean) => void;
}

/** Remplace window.confirm() par une boîte de dialogue propre à l'application. */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  readonly state = signal<ConfirmState | null>(null);

  ask(options: ConfirmOptions): Promise<boolean> {
    return new Promise<boolean>((resolve) => this.state.set({ ...options, resolve }));
  }

  answer(value: boolean): void {
    const current = this.state();
    this.state.set(null);
    current?.resolve(value);
  }
}
