import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { M01_ICON_SIZE, M01_ICON_STROKE, M01_ICONS } from '../../constants/m01-icons';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-events.component.html',
})
export class M01EventsComponent {
  readonly venue = MODEL_01_INFO.venue;
  readonly icons = M01_ICONS;
  readonly iconSize = M01_ICON_SIZE;
  readonly iconStroke = M01_ICON_STROKE;
}
