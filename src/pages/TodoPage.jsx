import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import { todoActions } from "../redux/slice/todo.slice";

const styles = {
    page: "min-h-screen bg-blue-300 flex items-start justify-center p-4 sm:p-8",
    card:
        "w-full max-w-xl rounded-2xl bg-white/80 backdrop-blur " +
        "border border-slate-200 shadow-sm",
    inner: "p-5 sm:p-7",
    divider: "mt-5 pt-5 border-t border-slate-200",
};

function TodoPage() {
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.todo.todos);
    const editTodo = useSelector((state) => state.todo.editTodo);

    // Save whenever todos changes
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text) => {
        if (!text || !text.trim()) {
            toast.error("Please enter a task!");
            return;
        }
        dispatch(todoActions.addTodo(text.trim()));
        toast.success("Task added!");
    };

    const deleteTodo = (id) => {
        dispatch(todoActions.deleteTodo(id));
        toast.error("Task deleted!");
    };

    const startEdit = (todo) => dispatch(todoActions.setEditTodo(todo));

    const updateTodo = (id, newText) => {
        if (!newText || !newText.trim()) {
            toast.error("Task cannot be empty!");
            return;
        }
        dispatch(todoActions.updateTodo({ id, text: newText.trim() }));
        toast.info("Task updated!");
    };

    const toggleComplete = (id) => {
        dispatch(todoActions.toggleComplete(id));
        toast("Task status changed");
    };

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.inner}>
                    <Header />
                    <TodoInput
                        addTodo={addTodo}
                        editTodo={editTodo}
                        updateTodo={updateTodo}
                    />
                    <div className={styles.divider}>
                        <TodoList
                            todos={todos}
                            deleteTodo={deleteTodo}
                            startEdit={startEdit}
                            toggleComplete={toggleComplete}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TodoPage;
