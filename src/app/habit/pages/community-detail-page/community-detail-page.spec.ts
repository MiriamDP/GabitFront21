import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityDetailPage } from './community-detail-page';

describe('CommunityDetailPage', () => {
  let component: CommunityDetailPage;
  let fixture: ComponentFixture<CommunityDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityDetailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
