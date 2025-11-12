import { Component } from '@angular/core';
import { Task } from '../../Task';
import { TaskItem } from "../task-item/task-item";
import { NgFor, NgIf, CommonModule } from '@angular/common';
import { TaskService } from '../../services/task-service';
import { AuthService } from '../../services/auth-service';
import { AddTask } from "../add-task/add-task";

@Component({
  selector: 'app-tasks',
  imports: [TaskItem, NgFor, AddTask, NgIf, CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  filter: 'all' | 'todo' | 'in-progress' | 'done' = 'all';
  error: string = '';
  currentUserId: string = '';
  currentUserName: string = '';

  constructor(private taskService: TaskService, private authService: AuthService) {
    const currentUser = this.authService.getCurrentUser();
    console.log('Current user:', currentUser);
    this.currentUserId = currentUser?.id || '';
    this.currentUserName = currentUser?.name || 'User';
    console.log('Current user name:', this.currentUserName);
  }

  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks) => {
      // Double-check: filter tasks by current user on client side
      this.tasks = tasks.filter(t => t.userId === this.currentUserId);
      this.applyFilter();
    })
  }

  applyFilter() {
    if (this.filter === 'all') {
      this.filteredTasks = this.tasks;
    } else if (this.filter === 'todo') {
      this.filteredTasks = this.tasks.filter(t => t.status === 'todo' || !t.status);
    } else if (this.filter === 'in-progress') {
      this.filteredTasks = this.tasks.filter(t => t.status === 'in-progress');
    } else if (this.filter === 'done') {
      this.filteredTasks = this.tasks.filter(t => t.status === 'done');
    }
  }

  setFilter(filter: 'all' | 'todo' | 'in-progress' | 'done') {
    this.filter = filter;
    this.applyFilter();
  }

  deleteTask(task: Task) {
    this.taskService.deleteTask(task).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== task.id);
        this.applyFilter();
        this.error = '';
      },
      error: (err) => {
        this.error = 'Unauthorized: Cannot delete another user\'s task';
        console.error(err);
      }
    });
  }

  toggleReminder(task: Task) {
    task.reminder = !task.reminder;
    this.taskService.updateTaskReminder(task).subscribe({
      next: () => {
        this.error = '';
      },
      error: (err) => {
        this.error = 'Unauthorized: Cannot modify another user\'s task';
        console.error(err);
      }
    });
  }

  updateTaskStatus(task: Task, status: 'todo' | 'in-progress' | 'done') {
    task.status = status;
    // Set reminder to false if task is in progress or done
    if (status === 'in-progress' || status === 'done') {
      task.reminder = false;
    }
    this.taskService.updateTaskStatus(task).subscribe({
      next: () => {
        this.applyFilter();
        this.error = '';
      },
      error: (err) => {
        this.error = 'Unauthorized: Cannot modify another user\'s task';
        console.error(err);
      }
    });
  }

  editTask(task: Task) {
    this.taskService.updateTask(task).subscribe({
      next: () => {
        this.error = '';
      },
      error: (err) => {
        this.error = 'Unauthorized: Cannot modify another user\'s task';
        console.error(err);
      }
    });
  }

  addTask(task: Task) {
    task.status = 'todo';
    this.taskService.addTask(task).subscribe({
      next: (task: Task) => {
        this.tasks.push(task);
        this.applyFilter();
        this.error = '';
      },
      error: (err) => {
        this.error = 'Failed to add task';
        console.error(err);
      }
    })
  }

}
