import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { tenderStatusModel } from '../../models/tender-status/tender-status.model';
import { ApiResponse } from '../../models/api-response.model';
import { API_BASE_URL } from '../../config/api.config';

@Injectable({
    providedIn: 'root'
})
export class tenderStatusService {

    private apiUrl = `${API_BASE_URL}/statuses`;

    constructor(private http: HttpClient) {}

    // Le backend attend du JSON (@RequestBody TenderStatusRequestDTO), pas du FormData
    createStatus(status: Pick<tenderStatusModel, 'name'>): Observable<tenderStatusModel> {
        return this.http
            .post<ApiResponse<tenderStatusModel>>(this.apiUrl, status)
            .pipe(map(response => response.payload));
    }

    getStatuses(): Observable<tenderStatusModel[]> {
        return this.http
            .get<ApiResponse<tenderStatusModel[]>>(this.apiUrl)
            .pipe(map(response => response.payload ?? []));
    }

    getStatusById(id: number): Observable<tenderStatusModel> {
        return this.http
            .get<ApiResponse<tenderStatusModel>>(`${this.apiUrl}/${id}`)
            .pipe(map(response => response.payload));
    }

    updateStatus(id: number, status: Pick<tenderStatusModel, 'name'>): Observable<tenderStatusModel> {
        return this.http
            .put<ApiResponse<tenderStatusModel>>(`${this.apiUrl}/${id}`, status)
            .pipe(map(response => response.payload));
    }

    deleteStatus(id: number): Observable<void> {
        return this.http
            .delete<ApiResponse<string>>(`${this.apiUrl}/${id}`)
            .pipe(map(() => undefined));
    }
}
