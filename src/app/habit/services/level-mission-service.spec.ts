import { TestBed } from '@angular/core/testing';

import { LevelMissionService } from './level-mission-service';

describe('LevelMissionService', () => {
  let service: LevelMissionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LevelMissionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
