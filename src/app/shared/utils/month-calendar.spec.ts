import { buildMonthWeeks } from './month-calendar';

describe('buildMonthWeeks', () => {
  it('builds March 2027 from Sunday and marks the party day', () => {
    const weeks = buildMonthWeeks('2027-03-26T21:30:00-05:00');

    expect(weeks[0]).toEqual([
      { day: null, isEventDay: false },
      { day: 1, isEventDay: false },
      { day: 2, isEventDay: false },
      { day: 3, isEventDay: false },
      { day: 4, isEventDay: false },
      { day: 5, isEventDay: false },
      { day: 6, isEventDay: false },
    ]);
    expect(weeks.flat().find((cell) => cell.isEventDay)).toEqual({
      day: 26,
      isEventDay: true,
    });
    expect(weeks.at(-1)?.some((cell) => cell.day === 31)).toBeTrue();
  });
});
