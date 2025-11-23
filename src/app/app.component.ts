import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CounterService } from './services/counter.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'project-counter-app';
  projectCount: number | string = 'Loading...';
  private subscription: Subscription | undefined;

  constructor(private counterService: CounterService) { }

  ngOnInit(): void {
    this.subscription = this.counterService.getServerSentEvent('http://localhost:8080/counter')
      .subscribe({
        next: (data: any) => {
          console.log('Received data:', data);
          this.projectCount = data;
        },
        error: (error: any) => {
          console.error('Error connecting to SSE:', error);
          this.projectCount = 'Error connecting to server';
        }
      });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
