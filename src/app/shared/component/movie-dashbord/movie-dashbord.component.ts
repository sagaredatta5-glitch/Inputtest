import { Component, OnInit } from '@angular/core';
import { Imovie } from '../../models/movie';
import { movieObj } from '../../const/movie';

@Component({
  selector: 'app-movie-dashbord',
  templateUrl: './movie-dashbord.component.html',
  styleUrls: ['./movie-dashbord.component.scss']
})
export class MovieDashbordComponent implements OnInit {

  movieArr:Array<Imovie> =[]
  constructor() { }

  ngOnInit(): void {
this.movieArr = movieObj

  }

}
