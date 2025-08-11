import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExibeAgenda } from './exibe-agenda';

describe('ExibeAgenda', () => {
  let component: ExibeAgenda;
  let fixture: ComponentFixture<ExibeAgenda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExibeAgenda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExibeAgenda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
