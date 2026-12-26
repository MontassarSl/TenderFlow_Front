import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TenderService } from './tender.service';

describe('TenderService', () => {
  let service: TenderService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TenderService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getTenders calls GET /tenders/tenders and unwraps the payload', () => {
    let result: any;
    service.getTenders().subscribe(r => (result = r));
    const req = http.expectOne('http://localhost:8081/api/tenders/tenders');
    req.flush({ status: 'OK', message: 'list', payload: [{ id: 1, reference: 'R1' }] });
    expect(result.length).toBe(1);
  });

  it('createTender posts to /tenders/tender with the TenderRequestDTO shape', () => {
    const body = {
      reference: 'ADO-1', title: 'T', description: '', statusLabel: 'Open',
      publicationDate: null, deadlineDate: null, createdBy: ''
    };
    service.createTender(body).subscribe();
    const req = http.expectOne('http://localhost:8081/api/tenders/tender');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);
    req.flush({ status: 'CREATED', message: 'ok', payload: { id: 1 } });
  });

  it('searchByTitleAndStatus always sends title (even empty) and only sends a non-empty status', () => {
    service.searchByTitleAndStatus('', '').subscribe();
    const req = http.expectOne(r => r.url === 'http://localhost:8081/api/tenders/search');
    expect(req.request.params.get('title')).toBe('');
    expect(req.request.params.has('status')).toBeFalse();
    req.flush({ status: 'OK', message: 'r', payload: [] });
  });

  it('searchByCreatedBy uses the backend path /ceraed-By', () => {
    service.searchByCreatedBy('anna').subscribe();
    const req = http.expectOne(r => r.url === 'http://localhost:8081/api/tenders/ceraed-By');
    expect(req.request.params.get('createdBy')).toBe('anna');
    req.flush({ status: 'OK', message: 'r', payload: [] });
  });
});
