import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/models/users';
import { CandeactivateGuard } from 'src/app/shared/services/candeactivate.guard';
import { UsersService } from 'src/app/shared/services/users.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  @ViewChild('userform') userform!: NgForm;
  isineditmode: boolean = false;
  editid!: string;
  userinfo!: Iusers;
  constructor(
    private _userservice: UsersService,
    private _router: Router,
    private _activatedroute: ActivatedRoute,
    private _uuidservice: UuidService
  ) {}

  ngOnInit(): void {
    this.patchdata();
  }

  patchdata() {
    this._activatedroute.paramMap.subscribe((params) => {
      console.log(params);
      let id = params.get('userid');
      console.log(id);

      if (id) {
        this._userservice.fetchuser(id).subscribe({
          next: (data) => {
            console.log(data);
            this.userinfo = data;
            this.isineditmode = true;
            setTimeout(() => {
              this.userform.form.patchValue(data);
            });
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    });
  }

  onupdateuser() {
    let updated_obj = { ...this.userform.value, id: this.editid };
    console.log(updated_obj);
    this._userservice.updateuser(updated_obj).subscribe({
      next: (data) => {
        console.log(data);
        this._router.navigate(['/users']);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  onSubmit() {
    let obj = { ...this.userform.value, id: this._uuidservice.uuid() };
    console.log(obj);
    this._userservice.createuser(obj).subscribe({
      next: (data) => {
        console.log(data);
        this._router.navigate(['/users']);
      },
      error: (err) => {
        console.log(err);
      },
    });

    
  }
  candeactivate(){
  if(this.userform.dirty&& this.isineditmode){
    let getconfirm=confirm('Are you sure you want to discard changes..!!')
    return getconfirm
  }
  return true
}

}

