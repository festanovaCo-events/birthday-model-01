import { countdownParts } from './countdown';

describe('countdownParts', () => {
  it('counts down to the target instant', () => {
    const now = Date.parse('2027-03-26T20:30:00-05:00');

    expect(countdownParts('2027-03-26T21:30:10-05:00', now)).toEqual({
      days: '0',
      hours: '01',
      minutes: '00',
      seconds: '10',
      isComplete: false,
    });
  });

  it('stays at zero after the target instant', () => {
    const now = Date.parse('2027-03-27T06:00:00-05:00');
    const parts = countdownParts('2027-03-26T21:30:00-05:00', now);

    expect(parts.isComplete).toBeTrue();
    expect(parts.days).toBe('0');
    expect(parts.hours).toBe('00');
    expect(parts.seconds).toBe('00');
  });
});
