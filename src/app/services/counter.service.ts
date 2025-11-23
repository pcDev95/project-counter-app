import { Injectable, NgZone } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CounterService {
  //private eventSource: EventSource | undefined;

  constructor(private _zone: NgZone) { }

  getServerSentEvent(url: string): Observable<any> {
    return new Observable(observer => {
      const eventSource = new EventSource(url);

      eventSource.addEventListener('countUpdate', (event: MessageEvent) => {
        // Use NgZone to ensure the UI updates immediately
        this._zone.run(() => {
          observer.next(event.data);
        });
      });

      eventSource.onerror = error => {
        this._zone.run(() => {
          observer.error(error);
        });
      };
    });
  }
}
