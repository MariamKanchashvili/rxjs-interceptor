import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryResponse, ProductResponse } from '../../models';

@Service()
export class StoreService {
    private http=inject(HttpClient)

    private baseUrl='https://shopapi.stepacademy.ge/api'

    getCategories():Observable<CategoryResponse>{
        return this.http.get<CategoryResponse>(`${this.baseUrl}/categories`)
    }
    getAllProducts():Observable<ProductResponse>{
        return this.http.get<ProductResponse>(`${this.baseUrl}/products`)
    }

}
