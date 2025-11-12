import { Component } from '@angular/core';
import { Button } from '../button/button';
import { UiService } from '../../services/ui-service';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-header',
  imports: [Button],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title = 'Task Tracker';
  showAddTask!: boolean;
  subscription!: Subscription;

  constructor(private uiService: UiService, private auth: AuthService, private router: Router) {
    this.subscription = this.uiService.onToggle().subscribe(value => this.showAddTask = value)
  }

  toggleAddTask() {
    this.uiService.toggleAddTask();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
