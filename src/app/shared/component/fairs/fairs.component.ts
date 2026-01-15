import { Component, OnInit } from '@angular/core';
import { FairsService } from '../../services/fairs.service';
import { Router } from '@angular/router';
import { Ifair } from '../../models/fairs';

@Component({
  selector: 'app-fairs',
  templateUrl: './fairs.component.html',
  styleUrls: ['./fairs.component.scss']
})
export class FairsComponent implements OnInit {
fairsarr: Array<Ifair> = [];
  constructor(private _fairservice:FairsService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this._fairservice.fetchallfairs()
    .subscribe({
      next:data=>{
        console.log(data);
        this.fairsarr=data
        this._router.navigate(['fairs', this.fairsarr[0].fairId]);

      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

}
