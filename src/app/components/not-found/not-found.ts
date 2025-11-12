import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-not-found',
  imports: [RouterModule],
  template: `
    <div class="not-found">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <a routerLink="/login">Go to Login</a>
    </div>
  `,
  styles: [`
    .not-found {
      text-align: center;
      margin-top: 50px;
    }
    a { color: blue; text-decoration: underline; }
  `]
})
export class NotFound {}
