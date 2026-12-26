import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderUpdate } from './tender-update';

describe('TenderUpdate', () => {
  let component: TenderUpdate;
  let fixture: ComponentFixture<TenderUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderUpdate],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
