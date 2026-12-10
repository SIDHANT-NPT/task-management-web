import { Observable } from "rxjs";
import { environment } from "../../environment/environment";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { DataService } from "./data.service";
import { User } from "../model/User";
import { map } from 'rxjs';


@Injectable({
    providedIn: "root"
})
export class SessionService {
    user!: User;
    constructor(
      private http: HttpClient,
      private dataService: DataService
    ) {}

    login(body: {email: string, password: string}, url: string): Observable<any> {
      return this.http.post(`${environment.api}/${url}`, body, {
         headers: {
            "Content-type": "application/json"
        }
      }).pipe(map((user: any) => {
          if(user.token) {
             this.user = new User();
            this.user.token = user.token;
            this.user.user_email = user.user_email;
            this.user.user_name = user.user_name;
            this.dataService.sendSharedData(this.user);
            console.log(this.user);
            return this.user;
          }
          return user;
      }));
    }

    public add<T>(body: T, url: string): Observable<any> {
      return this.http.post(`${environment.api}/${url}`, body, {
        headers: {
            "Content-type": "application/json"
        }
      });
    }

    public  list<T>(body: T | null, url: string): Observable<any> {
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