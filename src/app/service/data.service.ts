import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";


@Injectable({
    providedIn: "root"
})
export class DataService {

    sharedData: BehaviorSubject<any> = new BehaviorSubject<any>(null);

    constructor() {}

    sendSharedData<T>(value: T): void {
      this.sharedData.next(value)
    }

    getSharedData() {
        return this.sharedData.asObservable();
    }

}