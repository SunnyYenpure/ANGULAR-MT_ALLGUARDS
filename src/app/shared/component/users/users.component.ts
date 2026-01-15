import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../models/users';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements OnInit {
  userarray:Array<Iusers>=[]
  constructor(private _userservice: UsersService) {}

  ngOnInit(): void {
    this._userservice.fetchallusers()
    .subscribe({
      next:data=>{
        console.log(data);
        this.userarray=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }
}
