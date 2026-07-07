import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'MeteoApp';
  cittaCercata: string = '';
  meteoRicevuto: any = null;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get('https://api.openweathermap.org/data/2.5/weather?q=Milano&appid=e7097692cedcf0862887a6cd82e6f775&units=metric&lang=it').subscribe((dati: any) => {
      this.meteoRicevuto = dati;
      console.log('Dati meteo iniziali:', this.meteoRicevuto);
    });
  }

  cercaMeteo() {
    if (this.cittaCercata.trim() === '') return;
    this.http.get('https://api.openweathermap.org/data/2.5/weather?q=' + this.cittaCercata + '&appid=e7097692cedcf0862887a6cd82e6f775&units=metric&lang=it').subscribe((dati: any) => {
      this.meteoRicevuto = dati;
      console.log('Nuovo meteo ricevuto:', this.meteoRicevuto);
    });
  }
}
