import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';
import { buildMonthWeeks } from '../../shared/utils/month-calendar';

@Component({
  selector: 'app-m01-calendar',
  standalone: true,
  templateUrl: './m01-calendar.component.html',
})
export class M01CalendarComponent {
  readonly calendar = MODEL_01_INFO.calendar;
  readonly identity = MODEL_01_IDENTITY.calendar;
  readonly weeks = buildMonthWeeks(MODEL_01_IDENTITY.calendar.startsAt);
}
