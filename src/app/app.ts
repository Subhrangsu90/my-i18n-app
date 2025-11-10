import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = (signal($localize`my-i18n-app`));
  localesList = [
    { code: 'en-US', label: 'English' },
    { code: 'ar-SA', label: 'العربية' }
  ];

}
