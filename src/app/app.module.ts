import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule, // <-- Attivato per parlare con il server del meteo
    FormsModule       // <-- Attivato per la barra di ricerca della città
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
