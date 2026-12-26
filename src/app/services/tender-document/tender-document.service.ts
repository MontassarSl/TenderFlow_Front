import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../../models/api-response.model';
import { TenderDocument, TenderDocumentRequest } from '../../models/tender-document/tender-document.model';
import { API_BASE_URL } from '../../config/api.config';

@Injectable({
    providedIn: 'root'
})
export class TenderDocumentService {

    private apiUrl = `${API_BASE_URL}/documents`;

    constructor(private http: HttpClient) {}

    getDocuments(): Observable<TenderDocument[]> {
        return this.http
            .get<ApiResponse<TenderDocument[]>>(this.apiUrl)
            .pipe(map(response => response.payload ?? []));
    }

    getDocumentById(id: number): Observable<TenderDocument> {
        return this.http
            .get<ApiResponse<TenderDocument>>(`${this.apiUrl}/${id}`)
            .pipe(map(response => response.payload));
    }

    createDocument(document: TenderDocumentRequest): Observable<TenderDocument> {
        return this.http
            .post<ApiResponse<TenderDocument>>(this.apiUrl, document)
            .pipe(map(response => response.payload));
    }

    updateDocument(id: number, document: TenderDocumentRequest): Observable<TenderDocument> {
        return this.http
            .put<ApiResponse<TenderDocument>>(`${this.apiUrl}/${id}`, document)
            .pipe(map(response => response.payload));
    }

    deleteDocument(id: number): Observable<void> {
        return this.http
            .delete<ApiResponse<string>>(`${this.apiUrl}/${id}`)
            .pipe(map(() => undefined));
    }
}
