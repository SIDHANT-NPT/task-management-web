import { Injectable } from "@angular/core";
import Swal from "sweetalert2";




@Injectable({
    providedIn: "root"
})
export class AlertService {
    
   showAlert(msg: string, icon: boolean) {
       return Swal.fire({
          title: "Message",
          text: msg,
          icon: icon ? 'success' : "error",
        });
      }
}