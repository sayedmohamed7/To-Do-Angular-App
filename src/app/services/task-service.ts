import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs'
import { Task } from '../Task';
import { AuthService } from './auth-service';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json'
  })
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private apiUrl = 'http://localhost:5000/tasks'

  constructor(private http: HttpClient, private authService: AuthService) { }

  getTasks(): Observable<Task[]> {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id) {
      return this.http.get<Task[]>(`${this.apiUrl}?userId=${currentUser.id}`);
    }
    return this.http.get<Task[]>(this.apiUrl);
  }

  private isTaskOwner(task: Task): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser && currentUser.id && task.userId === currentUser.id;
  }

  deleteTask(task: Task): Observable<Task> {
    // Verify user owns the task before deletion
    if (!this.isTaskOwner(task)) {
      console.warn('Unauthorized: User cannot delete another user\'s task');
      return throwError(() => new Error('Unauthorized access'));
    }
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.delete<Task>(url);
  }

  updateTaskReminder(task: Task): Observable<Task> {
    // Verify user owns the task before update
    if (!this.isTaskOwner(task)) {
      console.warn('Unauthorized: User cannot update another user\'s task');
      return throwError(() => new Error('Unauthorized access'));
    }
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.put<Task>(url, task, httpOptions);
  }

  updateTaskStatus(task: Task): Observable<Task> {
    // Verify user owns the task before update
    if (!this.isTaskOwner(task)) {
      console.warn('Unauthorized: User cannot update another user\'s task');
      return throwError(() => new Error('Unauthorized access'));
    }
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.put<Task>(url, task, httpOptions);
  }

  updateTask(task: Task): Observable<Task> {
    // Verify user owns the task before update
    if (!this.isTaskOwner(task)) {
      console.warn('Unauthorized: User cannot update another user\'s task');
      return throwError(() => new Error('Unauthorized access'));
    }
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.put<Task>(url, task, httpOptions);
  }

  addTask(task: Task): Observable<Task> {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id) {
      task.userId = currentUser.id;
    }
    const url = `${this.apiUrl}`;
    return this.http.post<Task>(url, task, httpOptions);
  }

}
