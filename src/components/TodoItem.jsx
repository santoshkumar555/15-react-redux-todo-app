import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

const styles = {
    item:
        "flex items-start gap-3 rounded-2xl border border-slate-200 bg-white " +
        "px-4 py-3 shadow-sm",
    dotWrap: "pt-1",
    dot: "h-3 w-3 rounded-full bg-sky-500",
    dotDone: "bg-emerald-500",

    content: "flex-1 min-w-0",
    text: "text-sm font-medium text-slate-900 break-words",
    textDone: "line-through text-slate-400",

    meta: "mt-1 text-xs text-slate-500",
    badge:
        "inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 " +
        "text-[11px] font-semibold text-emerald-700 border border-emerald-100",

    actions: "flex gap-1",
    iconBtn:
        "rounded-xl p-2 border border-slate-200 " +
        "hover:bg-slate-300 active:scale-[0.99] " +
        "focus:outline-none focus:ring-2 focus:ring-sky-100",
    check: "text-emerald-600",
    edit: "text-indigo-600",
    trash: "text-rose-600",
};

const TodoItem = ({ todo, deleteTodo, startEdit, toggleComplete }) => {
    const isDone = todo.completed;

    return (
        <div className={styles.item}>
            <div className={styles.dotWrap}>
                <div
                    className={`${styles.dot} ${isDone ? styles.dotDone : ""}`}
                />
            </div>

            <div className={styles.content}>
                <div
                    className={`${styles.text} ${isDone ? styles.textDone : ""}`}
                >
                    {todo.text}
                </div>

                <div className={styles.meta}>
                    {isDone ? (
                        <span className={styles.badge}>Completed</span>
                    ) : (
                        "In progress"
                    )}
                </div>
            </div>

            <div className={styles.actions}>
                <button
                    onClick={() => toggleComplete(todo.id)}
                    className={styles.iconBtn}
                    title="Toggle complete"
                >
                    <FaCheck className={styles.check} />
                </button>

                <button
                    onClick={() => startEdit(todo)}
                    className={styles.iconBtn}
                    title="Edit"
                >
                    <FaEdit className={styles.edit} />
                </button>

                <button
                    onClick={() => deleteTodo(todo.id)}
                    className={styles.iconBtn}
                    title="Delete"
                >
                    <FaTrash className={styles.trash} />
                </button>
            </div>
        </div>
    );
};

export default TodoItem;
