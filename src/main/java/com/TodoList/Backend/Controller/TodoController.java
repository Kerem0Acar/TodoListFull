package com.TodoList.Backend.Controller;

import com.TodoList.Backend.Entity.Todo;
import com.TodoList.Backend.Repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:4200")
public class TodoController {

    @Autowired
    private TodoRepository todoRepository;

    @GetMapping
    public List<Todo> getAllTodos(){
        return todoRepository.findAll();
    }

    @PostMapping
    public Todo createTodo(@RequestBody Todo todo){
        return todoRepository.save(todo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @RequestBody Todo updatedTodo){
        return todoRepository.findById(id).map(existingTodo -> {
            existingTodo.setText((updatedTodo.getText()));
            existingTodo.setCompleted(updatedTodo.isCompleted());

            Todo savedTodo = todoRepository.save(existingTodo);
            return ResponseEntity.ok(savedTodo);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id){
        todoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
