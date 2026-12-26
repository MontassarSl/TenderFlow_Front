import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderDocumentList } from './tender-document-list';

describe('TenderDocumentList', () => {
  let component: TenderDocumentList;
  let fixture: ComponentFixture<TenderDocumentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderDocumentList],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderDocumentList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
