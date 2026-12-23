import { Component, Input } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  @Input() error: string | null = null;
  readonly copy = CONFIRMATION_COPY;
}
