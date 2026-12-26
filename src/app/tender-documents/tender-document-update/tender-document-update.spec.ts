import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderDocumentUpdate } from './tender-document-update';

describe('TenderDocumentUpdate', () => {
  let component: TenderDocumentUpdate;
  let fixture: ComponentFixture<TenderDocumentUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderDocumentUpdate],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderDocumentUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
