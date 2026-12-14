import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Trayectos } from './trayectos';

describe('Trayectos', () => {
  let component: Trayectos;
  let fixture: ComponentFixture<Trayectos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trayectos],
    }).compileComponents();

    fixture = TestBed.createComponent(Trayectos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
