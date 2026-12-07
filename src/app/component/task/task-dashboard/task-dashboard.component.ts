import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SessionService } from '../../../service/session.service';
import Swal from 'sweetalert2';
import { AlertService } from '../../../service/alert.service';
import { Task } from '../../../model/Task';
import { User } from '../../../model/User';
import { DataService } from '../../../service/data.service';

@Component({
  selector: 'app-task-dashboard',
  standalone: false,
  templateUrl: './task-dashboard.component.html',
  styleUrl: './task-dashboard.component.scss'
})
export class TaskDashboardComponent implements OnInit {  
  form!: FormGroup;
  submitForm: boolean = false;
  taskDetails: any;
  isOpen: boolean = false;
  isEditTask: boolean = false;
  tableList: Task[] = [];
  _id!: string;
  dashboardList: {count: number, name: string}[] = [];
  user!: User;


  constructor(
    private sessionService: SessionService,
    private alertService: AlertService,
    private dataService: DataService,
    private cdr: ChangeDetectorRef
  ) {
    this.dataService.getSharedData().subscribe(user => {
      console.log(user);
      
      this.user = user});
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      notes: new FormControl(null, [Validators.required]),
      priority: new FormControl("Low", [Validators.required]),
      due_date: new FormControl(null, [Validators.required]),
    })
    this.getTableList();
    this.getDashboardList();
  }

   getDashboardList(): void {
    this.sessionService.get(null, "task/getDashbordList").subscribe({
      next: (res) => {
        this.dashboardList = res;
      }, 
      error: (error) => {

      }
    })
  }

  controlInvalid(ctrName: string): boolean {
    return (this.form.controls[ctrName].invalid && this.form.controls[ctrName].touched)
    || (this.form.controls[ctrName].invalid && this.submitForm)
  }

  getTableList(): void {
     this.sessionService.list<Task>(null, "task/list").subscribe({
      next: (response: any) => {
        this.tableList = response.list; 
      },
      error: (error) => {}
    })
  }

  add(): void {
    if(this.form.invalid) this.submitForm = true;

    if(this.form.valid) {
      this.sessionService.add(this.form.value, "task/add").subscribe(
        {
          next: (response) => {
            this.isOpen = false;
            this.alertService.showAlert(response.msg, true).then(response => {
               this.taskDetails = response;
               this.getTableList();
               this.getDashboardList();
            }).catch(e => {});
          },
          error: (error) => {
            this.alertService.showAlert(error.msg, false);
          }
        }
      )
    }
  }

  taskEvent(_event: any): void {
    if (_event.isDeleteAction) {
      this.getTableList();
      this.getDashboardList();
    } else {
      this.isEditTask = true;
      this.isOpen = true;
      this._id = _event._doc._id;
      this.form.patchValue(_event._doc);
      this.cdr.detectChanges()
    }
  }

  close(): void {
    this.isOpen = false; 
    this.isEditTask = false
  }

  update(): void {
    const requestPayload = {
      ...this.form.value,
      _id: this._id
    }

    this.sessionService.add(requestPayload, "task/update").subscribe({
      next: (response) => {
        this.isOpen = false;
        this.alertService.showAlert(response.msg, true).then(value => {
            this.getTableList();
            this.getDashboardList();
        });
      }, 
      error: (error) => {}
    })
  }
}
