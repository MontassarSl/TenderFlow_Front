import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TenderDocumentService } from './tender-document.service';

describe('TenderDocumentService', () => {
  let service: TenderDocumentService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TenderDocumentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('createDocument posts the TenderDocumentRequestDTO shape with a numeric tenderId', () => {
    const body = { tenderId: 1, fileName: 'a.pdf', fileType: 'PDF', fileUrl: 'https://x/a.pdf' };
    service.createDocument(body).subscribe();
    const req = http.expectOne('http://localhost:8081/api/documents');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);
    req.flush({ status: 'CREATED', message: 'ok', payload: { id: 1, ...body } });
  });

  it('getDocuments unwraps the payload', () => {
    let result: any;
    service.getDocuments().subscribe(r => (result = r));
    http.expectOne('http://localhost:8081/api/documents')
      .flush({ status: 'OK', message: 'list', payload: [{ id: 1, fileName: 'a.pdf' }] });
    expect(result[0].fileName).toBe('a.pdf');
  });
});
