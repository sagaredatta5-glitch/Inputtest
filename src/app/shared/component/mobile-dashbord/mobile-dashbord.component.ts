import { Component, OnInit } from '@angular/core';
import { Imobile } from '../../models/mobile';
import { mobileProducts } from '../../const/mobile';

@Component({
  selector: 'app-mobile-dashbord',
  templateUrl: './mobile-dashbord.component.html',
  styleUrls: ['./mobile-dashbord.component.scss']
})
export class MobileDashbordComponent implements OnInit {
mobileArr :Array<Imobile> =[]
  
  constructor() { }

  ngOnInit(): void {

    this.mobileArr = mobileProducts
  }

}
