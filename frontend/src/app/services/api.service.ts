import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:3000/api'; // Backend URL

  constructor(private http: HttpClient) {}

  // ===== Categories =====
  getCategories(): Observable<any> {
    return this.http.get(`${this.baseUrl}/categories`);
  }

  createCategory(category: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/categories`, category);
  }
  /** Update category */
  updateCategory(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/categories/${id}`, data);
  }

  /** Delete category */
  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/categories/${id}`);
  }

  bulkCreateCategories(categories: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/categories/bulk`, categories);
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/auth/register`, data);
  }
  login(data: any) {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }
  // ===== Products =====
  getProducts(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        httpParams = httpParams.set(key, params[key]);
      });
    }
    return this.http.get(`${this.baseUrl}/products`, { params: httpParams });
  }

  createProduct(product: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/products`, product);
  }

  bulkCreateProducts(products: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/products/bulk`, products);
  }

  bulkUploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/products/bulk-file`, formData);
  }

  getProductsByCategory(categoryId: number) {
    return this.http.get(`${this.baseUrl}/products?categoryId=${categoryId}`);
  }
  /** Get single product by ID */
  getProductById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/products/${id}`);
  }
  /** Update product by ID */
  updateProduct(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/products/${id}`, data);
  }

  /** Delete product by ID */
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/products/${id}`);
  }
}
