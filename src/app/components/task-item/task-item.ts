import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Task } from '../../Task';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons'
import { NgStyle, NgClass, NgIf, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-item',
  imports: [FontAwesomeModule, NgStyle, NgClass, NgIf, CommonModule, FormsModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem implements OnInit {
  @Input() task!: Task;
  @Output() onDeleteTask: EventEmitter<Task> = new EventEmitter();
  @Output() onToggleReminder: EventEmitter<Task> = new EventEmitter();
  @Output() onUpdateStatus: EventEmitter<'todo' | 'in-progress' | 'done'> = new EventEmitter();
  @Output() onEditTask: EventEmitter<Task> = new EventEmitter();

  faTimes = faTimes;
  isEditing = false;
  editText = '';
  editDay = '';

  ngOnInit() {
    this.editText = this.task.text;
    this.editDay = this.task.day;
  }

  onDelete(task: Task) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.onDeleteTask.emit(task);
    }
  }

  onToggle(task: Task) {
    this.onToggleReminder.emit(task);
  }

  updateStatus(status: 'todo' | 'in-progress' | 'done') {
    this.onUpdateStatus.emit(status);
  }

  startEdit() {
    this.isEditing = true;
    this.editText = this.task.text;
    this.editDay = this.task.day;
  }

  saveEdit() {
    if (this.editText.trim()) {
      this.task.text = this.editText;
      this.task.day = this.editDay;
      this.onEditTask.emit(this.task);
      this.isEditing = false;
    }
  }

  cancelEdit() {
    this.isEditing = false;
    this.editText = this.task.text;
    this.editDay = this.task.day;
  }

}
