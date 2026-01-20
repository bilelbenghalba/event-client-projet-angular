import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // 1. Importi el HttpClient
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // 2. Importi l'URL mta3ek
import { Categorie } from '../models/categorie'; // 3. Importi el interface

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  // L'URL tji mel environment (http://localhost:8000/api/categories)
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) { } // 4. Injection de dépendance

  // Fonction bech tjib el list
  getCategories(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
