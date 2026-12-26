import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderStatusCreate } from './tender-status-create';

describe('TenderStatusCreate', () => {
  let component: TenderStatusCreate;
  let fixture: ComponentFixture<TenderStatusCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderStatusCreate],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderStatusCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
