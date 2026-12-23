import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { INVITATION_MESSAGES } from '../../../constants/invitation-messages';

@Component({
  selector: 'app-confirm-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-alert.component.html',
})
export class ConfirmAlertComponent {
  @Input() title: string = INVITATION_MESSAGES.wizard.sureTitle;
  @Input() message = '';
  @Input() secondaryMessage = '';
  @Input() confirmLabel: string = INVITATION_MESSAGES.wizard.accept;
  @Input() cancelLabel: string = INVITATION_MESSAGES.wizard.cancel;
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
