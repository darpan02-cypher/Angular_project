import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HimanshiResumeComponent } from './himanshi-resume.component';

describe('HimanshiResumeComponent', () => {
  let component: HimanshiResumeComponent;
  let fixture: ComponentFixture<HimanshiResumeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HimanshiResumeComponent]
    });
    fixture = TestBed.createComponent(HimanshiResumeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
