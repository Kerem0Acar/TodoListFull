import { Component, OnInit } from '@angular/core';
import { TodoService,Todo, TodoFilter } from '../todo.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit{
  todos$!: Observable<Todo[]>;
  currentFilter$!: Observable<TodoFilter>;

  constructor(private todoService : TodoService){}

  ngOnInit(): void {
    this.todos$ = this.todoService.filteredTodos$;
    this.currentFilter$ = this.todoService.getFilter();
  }

  deleteTodo(id: number):void{
    this.todoService.deleteTodo(id);
  }

  toggleCompleted( todo: Todo): void{
    this.todoService.updateTodo(todo.id, !todo.completed);
  }

  setFilter(filter: TodoFilter): void{
    this.todoService.setFilter(filter);
  }

}
