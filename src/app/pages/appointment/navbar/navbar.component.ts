import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  selected: number = 1;

  constructor(private router: Router) {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
    .subscribe((event: any) => {
      console.log(event);
      switch(event.url){
        case "/helthcare/doctor" : 
         this.selected = 2;
        break;
         case "/helthcare/book" : 
         this.selected = 3;
        break;
         case "/helthcare/visit" : 
         this.selected = 4;
        break;
         case "/helthcare/profile" : 
         this.selected = 5;
        break;
        default: 
         this.selected = 1;
        break
      }  
    })
  }
}
