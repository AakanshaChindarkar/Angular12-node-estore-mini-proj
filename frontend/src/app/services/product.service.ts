import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:3000/api/products';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, sort = 'ASC', search = ''): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString())
      .set('sort', sort)
      .set('search', search);
    return this.http.get(API_URL, { params });
  }

  create(product: any): Observable<any> {
    return this.http.post(API_URL, product);
  }

  update(id: number, product: any): Observable<any> {
    return this.http.put(`${API_URL}/${id}`, product);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${API_URL}/${id}`);
  }

  bulkUpload(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${API_URL}/bulk`, formData);
  }

  downloadReport(): Observable<Blob> {
    return this.http.get(`${API_URL}/report`, { responseType: 'blob' });
  }
}
