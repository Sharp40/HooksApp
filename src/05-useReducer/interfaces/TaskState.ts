import type Todo from "./Todo";

export default interface TaskState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}