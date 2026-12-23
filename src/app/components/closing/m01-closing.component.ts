import { Component } from '@angular/core';
import { MODEL_01_ASSETS } from '../../constants/assets/m01.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';

@Component({
  selector: 'app-m01-closing',
  standalone: true,
  templateUrl: './m01-closing.component.html',
})
export class M01ClosingComponent {
  readonly closing = MODEL_01_INFO.closing;
  readonly assets = MODEL_01_ASSETS.closing;
}
