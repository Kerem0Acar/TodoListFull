import { Component } from '@angular/core';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-add-todo',
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})

export class AddTodoComponent{
  newTodoText: string = "";
  
  constructor(private todoService: TodoService){}

  addTodo(): void{
    if(this.newTodoText.trim()){
      this.todoService.addTodo(this.newTodoText);
      this.newTodoText = "";
    }
  }


}

