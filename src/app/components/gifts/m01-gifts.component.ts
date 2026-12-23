import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { M01_ICON_SIZE, M01_ICON_STROKE, M01_ICONS } from '../../constants/icons/m01-icons.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';

@Component({
  selector: 'app-m01-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-gifts.component.html',
})
export class M01GiftsComponent {
  readonly gifts = MODEL_01_INFO.gifts;
  readonly identity = MODEL_01_IDENTITY.gifts;
  readonly icons = M01_ICONS;
  readonly iconSize = M01_ICON_SIZE;
  readonly iconStroke = M01_ICON_STROKE;
}
