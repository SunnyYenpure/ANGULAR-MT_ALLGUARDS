import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  @ViewChild('loginform') loginform!: NgForm;
  @ViewChild('signupform') signupform!: NgForm;
  alreadyhaveacc: boolean = false;
  constructor(private _authservice: AuthService, private _router: Router) {}



  ngOnInit(): void {}

 


  onlogin() {
    let obj = this.loginform.value;
    this._authservice.login(obj).subscribe({
      next: (data) => {
        console.log(data);
        this._authservice.savetoken(data.token);
        this._authservice.saveuserrole(data.userRole);
        this._router.navigate(['/home']);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  
  

  onsignup() {
    let obj = this.signupform.value;
    this._authservice.signup(obj).subscribe({
      next: (data) => {
        console.log(data);
        this._authservice.savetoken(data.token)
        this._authservice.saveuserrole(data.userRole)
        this.alreadyhaveacc=false
      },
      error:err=>{
        console.log(err);
        
      }
    });
  }
}
