import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobDetailPageComponent } from './job-detail-page.component';

describe('HomePageComponent', () => {
  let component: JobDetailPageComponent;
  let fixture: ComponentFixture<JobDetailPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JobDetailPageComponent]
    });
    fixture = TestBed.createComponent(JobDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
