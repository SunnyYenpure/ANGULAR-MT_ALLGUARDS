import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/models/users';
import { UsersService } from 'src/app/shared/services/users.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
})
export class UserComponent implements OnInit {
  userid!: string;
  userinfo!: Iusers;

  constructor(
    private _activattedroutes: ActivatedRoute,
    private _userservice: UsersService,
    private _matdailog: MatDialog,
    private _router: Router
  ) {}

  ngOnInit(): void {
    this._activattedroutes.paramMap.subscribe((params) => {
      console.log(params);
      let id = params.get('userid');
      if (id) {
        this._userservice.fetchuser(id).subscribe({
          next: (data) => {
            console.log(data);
            this.userinfo = data;
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    });
  }

  onremove(userid: string) {
    let configobj = new MatDialogConfig();
    configobj.width = '450px';
    configobj.disableClose = true;
    configobj.data = 'Are you sure you want to remove this users..!!';

    let matdailogref = this._matdailog.open(GetConfirmComponent, configobj);

    matdailogref.afterClosed().subscribe({
      next: (data) => {
        console.log(data);
        if (data) {
          this._userservice.removeuser(userid).subscribe({
            next: (data) => {
              this._router.navigate(['/users']);
            },
          });
        }
      },
    });
  }
}

