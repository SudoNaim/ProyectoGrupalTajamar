import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrearTrayecto } from './crear-trayecto';

describe('CrearTrayecto', () => {
  let component: CrearTrayecto;
  let fixture: ComponentFixture<CrearTrayecto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearTrayecto],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearTrayecto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
