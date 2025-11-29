import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolverEvaluacionComponent } from './resolver-evaluacion.component';

describe('ResolverEvaluacionComponent', () => {
  let component: ResolverEvaluacionComponent;
  let fixture: ComponentFixture<ResolverEvaluacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResolverEvaluacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolverEvaluacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
