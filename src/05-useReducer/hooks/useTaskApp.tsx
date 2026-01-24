import { useState } from "react"
import type Todo from "../interfaces/Todo";

export const useTaskApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.length === 0) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };

    //todos.push(newTodo) // esta es mala practica, usar las de abajo

    //setTodos((prev) => [...prev, newTodo]); // Forma 1
    setTodos([...todos, newTodo]); // Forma2

    setInputValue('');//Limpiar caja de texto
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed }
      }
      return todo;
    }); 

    setTodos(updatedTodos);

  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    // Cuando se le de la tecla Enter agrega el todo
    if (e.key === 'Enter') {
      addTodo();
    }

  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  
  return {
    todos,
    inputValue,
    completedCount,
    totalCount,

    addTodo,
    deleteTodo,
    toggleTodo,
    handleKeyPress,
  }
}
