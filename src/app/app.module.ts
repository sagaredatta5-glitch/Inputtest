import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import {MatButtonModule} from '@angular/material/button';
import { MobileDashbordComponent } from './shared/component/mobile-dashbord/mobile-dashbord.component';
import { MobileCardComponent } from './shared/component/mobile-card/mobile-card.component';
import { MovieDashbordComponent } from './shared/component/movie-dashbord/movie-dashbord.component';
import { MovieCardComponent } from './shared/component/movie-card/movie-card.component';

@NgModule({
  declarations: [
    AppComponent,
    PostCardComponent,
    MobileDashbordComponent,
    MobileCardComponent,
    MovieDashbordComponent,
    MovieCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
