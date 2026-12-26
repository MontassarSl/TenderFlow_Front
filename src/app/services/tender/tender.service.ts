import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../../models/api-response.model';
import { StatusDocumentCount, Tender, TenderRequest } from '../../models/tender/tender.model';
import { API_BASE_URL } from '../../config/api.config';

@Injectable({
    providedIn: 'root'
})
export class TenderService {

    private apiUrl = `${API_BASE_URL}/tenders`;

    constructor(private http: HttpClient) {}

    getTenders(): Observable<Tender[]> {
        return this.http
            .get<ApiResponse<Tender[]>>(`${this.apiUrl}/tenders`)
            .pipe(map(response => response.payload ?? []));
    }

    getTenderById(id: number): Observable<Tender> {
        return this.http
            .get<ApiResponse<Tender>>(`${this.apiUrl}/${id}`)
            .pipe(map(response => response.payload));
    }

    createTender(tender: TenderRequest): Observable<Tender> {
        return this.http
            .post<ApiResponse<Tender>>(`${this.apiUrl}/tender`, tender)
            .pipe(map(response => response.payload));
    }

    updateTender(id: number, tender: TenderRequest): Observable<Tender> {
        return this.http
            .put<ApiResponse<Tender>>(`${this.apiUrl}/${id}`, tender)
            .pipe(map(response => response.payload));
    }

    deleteTender(id: number): Observable<void> {
        return this.http
            .delete<ApiResponse<string>>(`${this.apiUrl}/${id}`)
            .pipe(map(() => undefined));
    }

    // GET /search?title=&status=
    // Précaution : on envoie toujours "title" (même vide) pour que la requête JPQL
    // `LOWER(CONCAT('%', :title, '%'))` ne reçoive jamais un paramètre null sous PostgreSQL.
    searchByTitleAndStatus(title: string, status: string): Observable<Tender[]> {
        let params = new HttpParams().set('title', title ?? '');
        if (status) {
            params = params.set('status', status);
        }
        return this.http
            .get<ApiResponse<Tender[]>>(`${this.apiUrl}/search`, { params })
            .pipe(map(response => response.payload ?? []));
    }

    // GET /search-by-date?start=&end=  (les deux dates sont obligatoires côté backend)
    searchByPublicationDate(start: string, end: string): Observable<Tender[]> {
        const params = new HttpParams().set('start', start).set('end', end);
        return this.http
            .get<ApiResponse<Tender[]>>(`${this.apiUrl}/search-by-date`, { params })
            .pipe(map(response => response.payload ?? []));
    }

    // Attention : le chemin "/ceraed-By" contient une faute de frappe dans le TenderController.
    // Si tu le corriges côté Java (/created-by), pense à le corriger ici aussi.
    searchByCreatedBy(createdBy: string): Observable<Tender[]> {
        const params = new HttpParams().set('createdBy', createdBy);
        return this.http
            .get<ApiResponse<Tender[]>>(`${this.apiUrl}/ceraed-By`, { params })
            .pipe(map(response => response.payload ?? []));
    }

    // Même remarque : le chemin backend est "/status_docuemnts_count" (faute de frappe)
    getDocumentCountByStatus(): Observable<StatusDocumentCount[]> {
        return this.http
            .get<ApiResponse<StatusDocumentCount[]>>(`${this.apiUrl}/status_docuemnts_count`)
            .pipe(map(response => response.payload ?? []));
    }
}
