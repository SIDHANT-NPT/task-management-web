import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { FormControl, FormGroup } from '@angular/forms';
import { Task } from '../../../model/Task';
import { AlertService } from '../../../service/alert.service';
import { SessionService } from '../../../service/session.service';

@Component({
  selector: 'app-dashboard-table',
  standalone: false,
  templateUrl: './dashboard-table.component.html',
  styleUrl: './dashboard-table.component.scss'
})
export class DashboardTableComponent implements OnInit{
  @Input('tableList') tableList: Task[] = [];
  @Output("taskEvent") taskEvent: EventEmitter<Task | {isDeleteAction: boolean}> = new EventEmitter<Task | {isDeleteAction: boolean}>();
  form!: FormGroup

  constructor(
    private sessionService: SessionService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      title: new FormControl(null),
      priority: new FormControl(-1),
      open: new FormControl(-1)
    });

    const newTableList = [...this.tableList];

    this.form.valueChanges.subscribe({
      next: (control) => {
        console.log(control);
        this.tableList = newTableList.filter(value => {
          if(control.title != "" && control.priority == -1 && control.open == -1) {
            return value.title.toLowerCase().includes(control.title) 
          }else if(control.title != "" && control.priority != -1 && control.open != -1) {
              return value.title.toLowerCase().includes(control.title) && value.priority.toLowerCase() == control.priority.toLowerCase()
          }  else {
            return newTableList;
          } 
        })
      },
      error: () => {

      }
    })
  }


  edit(_id: string): void {
    this.sessionService.get({_id: _id}, "task/findSingleTask").subscribe({
      next: (response) => {
        this.taskEvent.emit(response);
      }, 
      error: (error) => {}
    })
  }


  delete(_id: string): void  {
    this.sessionService.add({_id: _id}, "task/delete").subscribe({
      next: (response) => {
         this.alertService.showAlert(response.msg, true).then(value => {
          this.taskEvent.emit({isDeleteAction: true})
        });
       
      },
      error: (error) =>{

      }
    }) 
  }
}
