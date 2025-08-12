import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../todo.service';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {

  @Input() todo!: Todo;
  @Output() delete = new EventEmitter<number>();
  @Output() toggleCompleted = new EventEmitter<void>();

  onDelete(): void {
    this.delete.emit(this.todo.id);
  }

  onToggle(): void {
    this.toggleCompleted.emit();
  }
  
}
