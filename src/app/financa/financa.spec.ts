import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Financa } from './financa';
import { FormsModule } from '@angular/forms';

describe('FinancaComponent', () => {
  let component: Financa;
  let fixture: ComponentFixture<Financa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Financa],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(Financa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve ser criado', () => {
    expect(component).toBeTruthy();
  });
});