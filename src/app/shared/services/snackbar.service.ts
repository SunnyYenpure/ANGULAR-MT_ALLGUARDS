import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  constructor(private _snackbarservice: MatSnackBar) {}

  opensnackbar(msg: string) {
    this._snackbarservice.open(msg, 'close', {
      duration: 3000,
      horizontalPosition: 'start',
      verticalPosition: 'top',
    });
  }
}
