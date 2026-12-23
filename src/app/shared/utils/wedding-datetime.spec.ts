import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import {
  formatHourMinute,
  formatLongDate,
  formatModelTime,
  toGoogleCalendarStamp,
} from './wedding-datetime';

describe('wedding datetime', () => {
  const partyStart = '2027-03-26T21:30:00-05:00';
  const partyEnd = '2027-03-27T05:00:00-05:00';

  it('converts Bogota local time to a Google Calendar stamp', () => {
    expect(toGoogleCalendarStamp(partyStart)).toBe('20270327T023000Z');
    expect(toGoogleCalendarStamp(partyEnd)).toBe('20270327T100000Z');
  });

  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2027-03-12T23:59:59-05:00')).toBe('12 de marzo de 2027');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('12 de marzo de 2027');
  });

  it('formats the birthday party time', () => {
    expect(formatModelTime(partyStart)).toBe('9:30 PM');
    expect(formatHourMinute(partyStart)).toBe('21:30');
    expect(WEDDING_INFO.dates.hoursLabel).toBe('21:30 a 05:00hs');
  });

  it('builds calendar and instagram links from the celebrant and the party times', () => {
    expect(WEDDING_INFO.events.party.calendarUrl).toContain('20270327T023000Z');
    expect(WEDDING_INFO.events.party.calendarUrl).toContain('Cumplea%C3%B1os+de+Katherina');
    expect(WEDDING_INFO.couple.hashtag).toBe('#Katherina20');
    expect(WEDDING_INFO.sections.instagram.hashtag).toBe(WEDDING_INFO.couple.hashtag);
    expect(WEDDING_INFO.sections.instagram.url).toBe(
      'https://www.instagram.com/explore/tags/Katherina20/',
    );
  });
});
