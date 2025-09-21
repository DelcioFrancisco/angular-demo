import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOpportunities } from './list-opportunities';

describe('ListOpportunities', () => {
  let component: ListOpportunities;
  let fixture: ComponentFixture<ListOpportunities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOpportunities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOpportunities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
