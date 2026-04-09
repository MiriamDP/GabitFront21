import { TestBed } from '@angular/core/testing';

import { HabitProgressService } from './habit-progress-service';

describe('HabitProgress', () => {
  let service: HabitProgressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HabitProgressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
