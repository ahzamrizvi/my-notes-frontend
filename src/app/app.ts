import { Component, signal } from '@angular/core';
import { Folio} from './folio/folio';

@Component({
  selector: 'app-root',
  imports: [Folio],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my_notes');
}
