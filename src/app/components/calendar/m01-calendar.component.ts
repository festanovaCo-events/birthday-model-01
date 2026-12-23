import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';
import { buildMonthWeeks } from '../../shared/utils/month-calendar';

@Component({
  selector: 'app-m01-calendar',
  standalone: true,
  templateUrl: './m01-calendar.component.html',
})
export class M01CalendarComponent {
  readonly calendar = MODEL_01_INFO.calendar;
  readonly weeks = buildMonthWeeks(MODEL_01_INFO.calendar.startsAt);
}
