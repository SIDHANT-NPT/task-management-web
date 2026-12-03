import { Observable } from "rxjs";
import { environment } from "../../environment/environment";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";


@Injectable({
    providedIn: "root"
})
export class SessionService {
    

    constructor(private http: HttpClient) {}

      add<T>(body: T, url: string): Observable<any> {
      return this.http.post(`${environment.api}/${url}`, body, {
        headers: {
            "Content-type": "application/json"
        }
      });
    }

    list<T>(body: T | null, url: string): Observable<any> {
      return this.http.post(`${environment.api}/${url}`, body, {
        headers: {
            "Content-type": "application/json"
        }
      }); 
    }

    get<T>(body: T | null, url: string): Observable<any> {
      return this.http.post(`${environment.api}/${url}`, body, {
        headers: {
            "Content-type": "application/json"
        }
      }); 
    }
}