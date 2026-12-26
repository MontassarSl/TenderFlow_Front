import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderStatusUpdate } from './tender-status-update';

describe('TenderStatusUpdate', () => {
  let component: TenderStatusUpdate;
  let fixture: ComponentFixture<TenderStatusUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderStatusUpdate],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderStatusUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
