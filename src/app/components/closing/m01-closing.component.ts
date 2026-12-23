import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-closing',
  standalone: true,
  templateUrl: './m01-closing.component.html',
})
export class M01ClosingComponent {
  readonly closing = MODEL_01_INFO.closing;
}
