import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { M01_ICON_SIZE, M01_ICON_STROKE, M01_ICONS } from '../../constants/icons/m01-icons.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';

@Component({
  selector: 'app-m01-dress-code',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-dress-code.component.html',
})
export class M01DressCodeComponent {
  readonly dress = MODEL_01_INFO.dressCode;
  readonly identity = MODEL_01_IDENTITY.dressCode;
  readonly icons = M01_ICONS.dress;
  readonly iconSize = M01_ICON_SIZE;
  readonly iconStroke = M01_ICON_STROKE;
}
