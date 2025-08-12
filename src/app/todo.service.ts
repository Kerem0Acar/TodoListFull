import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; //Bu sınıfın bir servis olduğunu, servislere enjekte edilebileceğini bildirir.
import { BehaviorSubject, Observable, combineLatest, of } from 'rxjs'; // Görev listesinde herhangi bir değiişiklik olduğunda tüm bileşenlerde anında güncellenir.
import { catchError, filter, map } from 'rxjs/operators';

export interface Todo{
  id: number;
  text: string;
  completed: boolean;
}
export type TodoFilter = "all" |"active"|"completed";

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private readonly API_URL = 'http://localhost:8080/api/todos';
  private todos: Todo[] = [];
  private nextId = 0;
  private todoSubject = new BehaviorSubject<Todo[]>([]);// Görev listesinde herahngi bir değişiklik olduğunda, bu listeye abome olan tüm bileşenler anında güncellenir.
  private filterSubject = new BehaviorSubject<TodoFilter>("all");
  
  filteredTodos$: Observable<Todo[]>;
  
  constructor(private http: HttpClient) {
    this.filteredTodos$ = combineLatest([
      this.todoSubject.asObservable(),
      this.filterSubject.asObservable()
    ]).pipe(
      map(([todos, filter]) => {
        switch (filter) {
          case 'active':
            return todos.filter(todo => !todo.completed);
          case 'completed':
            return todos.filter(todo => todo.completed);
          default:
            return todos;
        }
      })
    );

    this.loadTodos();
  }


  private loadTodos(): void {
    this.http.get<Todo[]>(this.API_URL).pipe(
      catchError(error => {
        console.error('Görevler yüklenirken bir hata oluştu', error);
        return of([]); // Hata durumunbda boş bir observable döndür.
      })
    ).subscribe(todos => {
      this.todos = todos;
      this.todoSubject.next([...this.todos]);
    });
  }


  getTodos(): Observable<Todo[]>{
  return this.todoSubject.asObservable();
  }


  addTodo(text: string): void {
    const newTodo: Todo={text: text, completed: false} as Todo;
    this.http.post<Todo>(this.API_URL, newTodo).subscribe(addedTodo => {
      this.todos.push(addedTodo);
      this.todoSubject.next([...this.todos]);
    });
  }

  deleteTodo(id: number): void {
    this.http.delete(`${this.API_URL}/${id}`).subscribe(() => {
      this.todos = this.todos.filter(todo => todo.id != id);
      this.todoSubject.next([...this.todos]);
    });
  }

  updateTodo(id: number, completed: boolean): void{
    const todoToUpdate = this.todos.find(todo => todo.id == id);
    if (todoToUpdate){
      todoToUpdate.completed = completed;
      this.http.put(`${this.API_URL}/${id}`, todoToUpdate).subscribe(() => {
        this.todoSubject.next([...this.todos]);
      });
    }
  }

  setFilter(filter: TodoFilter): void{
    this.filterSubject.next(filter);
  }

  getFilter(): Observable<TodoFilter>{
    return this.filterSubject.asObservable();
  }

}
