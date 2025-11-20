import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular_questions');

  // ------------------------------------------------------------------------------------------------------
 
  visibleDiv: string | null = null;
  showDiv(name: string) {
    this.visibleDiv = name;
    console.log('cliked')
  }

// ------------------------------------------------------------------------------------------------------
 
data: any = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchData();
  }

  fetchData() {
    this.http
      .get('https://jsonplaceholder.typicode.com/todos')
      .subscribe((res) => {
        this.data = res;
         console.log(this.data);
      });
  }

  // ------------------------------------------------------------------------------------------------------
}
