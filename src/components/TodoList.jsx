import TodoItem from "./TodoItem";

const styles = {
    box: "space-y-2",
    empty:
        "rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 " +
        "text-center text-sm text-slate-500",
};

const TodoList = ({ todos, deleteTodo, startEdit, toggleComplete }) => {
    if (!todos.length) {
        return (
            <div className={styles.empty}>
                No tasks yet. Add your first one ✨
            </div>
        );
    }

    return (
        <div className={styles.box}>
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    deleteTodo={deleteTodo}
                    startEdit={startEdit}
                    toggleComplete={toggleComplete}
                />
            ))}
        </div>
    );
};

export default TodoList;
