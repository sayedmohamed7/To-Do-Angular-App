import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Tasks } from '../tasks/tasks';
@Component({
  selector: 'app-dashboard',
  imports: [Header, Tasks],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
