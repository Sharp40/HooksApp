/* Un reducer es una función que siempre va devolver un estado nuevo
*  o siempre debe devolver un valor,
*  los valores nulos rompen esa regla, siempre debe de dovolver 
*  un valor diferente a null, 
*  si regresa literal va ser literal
* 
* Una ación permite poner un nuevo estado
* Un reducer deve devolver un nuevo estado no una mutación
* */

import type TaskState from "../interfaces/TaskState";
import type Todo from "../interfaces/Todo";
import * as z from "zod";


export type TasksAction = 
| { type: 'ADD_TODO',    payload:  string }
| { type: 'TOGGLE_TODO', payload:  number }
| { type: 'DELETE_TODO', payload:  number };

const TodoScheme = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const TaskStateScheme = z.object({
    todos: z.array(TodoScheme),
    length: z.number(),
    completed: z.number(),
    pending: z.number()
});


// Inicializar estado
export const getTasksInitialState = (): TaskState => {
    const localStorageState = localStorage.getItem('tasks-state');
    //const sessionStorageState = sessionStorage.getItem('tasks-state');

    // if (!sessionStorageState)
    // return {
    //     todos: [],
    //     completed: 0,
    //     pending: 0,
    //     length: 0
    // }
    if (!localStorageState) {
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0
        }
    }

    // validar mendiante zod
    const result = TaskStateScheme.safeParse(JSON.parse(localStorageState));

    if (result.error) {
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0
        }
    }

    //return JSON.parse(sessionStorageState);
    //return JSON.parse(localStorageState);
    return result.data;
};


export const tasksReducer = (state: TaskState, action: TasksAction): TaskState => {
    // Es comun ver switch o if dentro de un reducer

    switch (action.type) {
        case 'ADD_TODO':
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false,
            };
            //! No hacer esto
            //state.todos.push(newTodo);

            //! Mejor esto
            return {
                ...state,
                length: state.todos.length + 1,
                pending: state.pending + 1,
                todos: [...state.todos, newTodo]
            };

        case 'TOGGLE_TODO': {
            const updatedTodos = state.todos.map((todo) => {
                if (todo.id === action.payload) {
                    return { ...todo, completed: !todo.completed }
                }
                return todo;
            }); 

            const completedTodos = updatedTodos.filter((todo) => todo.completed).length;
            const pendingTodos = updatedTodos.filter((todo) => !todo.completed).length;

            return {
                ...state,
                length: state.todos.length,
                todos: updatedTodos,
                completed: completedTodos,
                pending: pendingTodos,

            };
        }

        case 'DELETE_TODO': {
            const currentTodos = state.todos.filter((todo) => todo.id === action.payload);
            const completedTodos = currentTodos.filter((todo) => todo.completed).length;
            const pendingTodos = currentTodos.filter((todo) => !todo.completed).length;

            return {
                ...state,
                todos: currentTodos,
                length: currentTodos.length,
                completed: completedTodos,
                pending: pendingTodos,
            };
        }

        default:
            return state;
    };

    return state;
};