import { createSlice } from "@reduxjs/toolkit";

const loadTodos = () => {
    try {
        const raw = localStorage.getItem("todos");
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

const initialState = {
    todos: loadTodos(),
    editTodo: null,
};

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        setTodos(state, action) {
            state.todos = action.payload || [];
        },

        addTodo(state, action) {
            const text = action.payload;

            const newTodo = {
                id: Date.now(),
                text,
                completed: false,
            };

            state.todos.push(newTodo);
        },

        deleteTodo(state, action) {
            const id = action.payload;
            state.todos = state.todos.filter((todo) => todo.id !== id);
        },

        setEditTodo(state, action) {
            state.editTodo = action.payload;
        },

        updateTodo(state, action) {
            const { id, text } = action.payload;

            const todo = state.todos.find((t) => t.id === id);
            if (todo) {
                todo.text = text;
            }

            state.editTodo = null;
        },

        toggleComplete(state, action) {
            const id = action.payload;

            const todo = state.todos.find((t) => t.id === id);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
    },
});

export const todoActions = todoSlice.actions;
console.log(todoActions);
const todoReducer = todoSlice.reducer;
console.log(todoReducer);
export default todoReducer;
