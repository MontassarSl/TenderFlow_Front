import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { tenderStatusService } from './status.service';

describe('tenderStatusService', () => {
  let service: tenderStatusService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(tenderStatusService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getStatuses unwraps the ApiResponse payload', () => {
    let result: any;
    service.getStatuses().subscribe(r => (result = r));
    const req = http.expectOne('http://localhost:8081/api/statuses');
    expect(req.request.method).toBe('GET');
    req.flush({ status: 'OK', message: 'list', payload: [{ id: 1, name: 'Open' }] });
    expect(result).toEqual([{ id: 1, name: 'Open' }]);
  });

  it('createStatus sends a JSON body (not FormData)', () => {
    service.createStatus({ name: 'Draft' }).subscribe();
    const req = http.expectOne('http://localhost:8081/api/statuses');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ name: 'Draft' });
    expect(req.request.body instanceof FormData).toBeFalse();
    req.flush({ status: 'CREATED', message: 'ok', payload: { id: 3, name: 'Draft' } });
  });

  it('deleteStatus calls DELETE /statuses/{id}', () => {
    service.deleteStatus(3).subscribe();
    const req = http.expectOne('http://localhost:8081/api/statuses/3');
    expect(req.request.method).toBe('DELETE');
    req.flush({ status: 'OK', message: 'deleted', payload: null });
  });
});
