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
  erroreMessaggio: string = ''; // Questo serve per salvare la scritta dell'errore!
  cronologiaCitta: string[] = ['Milano', 'Roma', 'Torino'];


  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get('https://api.openweathermap.org/data/2.5/weather?q=Milano&appid=e7097692cedcf0862887a6cd82e6f775&units=metric&lang=it').subscribe((dati: any) => {
      this.meteoRicevuto = dati;
      console.log('Dati meteo iniziali:', this.meteoRicevuto);
    });
  }


  // MODIFICA 1: Aggiungiamo (cittaDaCronologia?: string) per accettare i clic sui pulsanti

  cercaMeteo(cittaDaCronologia?: string) {
    // 1. Se l'utente ha cliccato sulla cronologia, aggiorniamo SUBITO la casella di testo
    if (cittaDaCronologia) {
      this.cittaCercata = cittaDaCronologia;
    }

    // 2. Controlliamo se la casella è vuota
    if (this.cittaCercata.trim() === '') return;

    // 3. Facciamo la chiamata usando direttamente il valore della casella aggiornata
    this.http.get('https://api.openweathermap.org/data/2.5/weather?q=' + this.cittaCercata + '&appid=e7097692cedcf0862887a6cd82e6f775&units=metric&lang=it').subscribe({

      next: (dati: any) => {
        this.meteoRicevuto = dati;
        this.erroreMessaggio = ''; // Puliamo eventuali errori precedenti

        // Aggiungiamo alla cronologia solo se non esiste già con lo stesso nome esatto restituito dall'API
        if (!this.cronologiaCitta.includes(dati.name)) {
          this.cronologiaCitta.unshift(dati.name);
        }

        // NOTA: NON azzeriamo this.cittaCercata = ''; così il nome rimane visibile nella casella come volevi tu!
      },

      error: (err: any) => {
        this.meteoRicevuto = null;
        this.erroreMessaggio = "Città non trovata! Controlla come l'hai scritta. ❌";
        this.cittaCercata = ''; // In caso di errore svuotiamo per far riprovare
      }
    });
  }
  cancellaDallaCronologia(cittaDaRimuovere: string, evento: Event) {
    // Questo comando fondamentale blocca il click del pulsante X, evitando che si attivi anche il meteo della città!
    evento.stopPropagation();

    // Troviamo dove si trova la città nella lista
    const indice = this.cronologiaCitta.indexOf(cittaDaRimuovere);

    // Se la trova (ovvero l'indice è diverso da -1), la cancella dalla lista
    if (indice !== -1) {
      this.cronologiaCitta.splice(indice, 1);
    }
  }

}

