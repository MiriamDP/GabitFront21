import { HabitCounterPipe } from './habit-counter-pipe';

describe('HabitCounterPipe', () => {
  it('create an instance', () => {
    const pipe = new HabitCounterPipe();
    expect(pipe).toBeTruthy();
  });
});
