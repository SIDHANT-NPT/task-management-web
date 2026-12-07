import { Component, OnInit } from '@angular/core';
import { DataService } from '../../service/data.service';
import { User } from '../../model/User';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit{
  user!: User;

  constructor(private dataService: DataService) {};

  ngOnInit(): void {
    // this.dataService.getSharedData().subscribe(value =>  this.user = value);  
  }
}
