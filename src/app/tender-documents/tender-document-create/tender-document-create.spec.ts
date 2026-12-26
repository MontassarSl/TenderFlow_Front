import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TenderDocumentCreate } from './tender-document-create';

describe('TenderDocumentCreate', () => {
  let component: TenderDocumentCreate;
  let fixture: ComponentFixture<TenderDocumentCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderDocumentCreate],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TenderDocumentCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
