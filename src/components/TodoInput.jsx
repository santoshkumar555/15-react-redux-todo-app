/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";

const styles = {
    row: "flex items-center gap-2",
    input:
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 " +
        "text-sm text-slate-900 placeholder:text-slate-400 " +
        "focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300",
    btn:
        "shrink-0 rounded-xl bg-sky-600 px-4 py-3 text-white " +
        "shadow-sm hover:bg-sky-700 active:scale-[0.99] " +
        "focus:outline-none focus:ring-2 focus:ring-sky-200",
    btnEdit: "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-200",
    hint: "mt-2 text-xs text-slate-500",
};

const TodoInput = ({ addTodo, editTodo, updateTodo }) => {
    const [text, setText] = useState("");

    useEffect(() => {
        setText(editTodo?.text || "");
    }, [editTodo]);

    const handleSubmit = () => {
        const value = text.trim();
        if (!value) return;

        if (editTodo) updateTodo(editTodo.id, value);
        else addTodo(value);

        setText("");
    };

    return (
        <div>
            <div className={styles.row}>
                <input
                    className={styles.input}
                    value={text}
                    placeholder="Add a task…"
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSubmit();
                    }}
                />

                <button
                    onClick={handleSubmit}
                    className={`${styles.btn} ${editTodo ? styles.btnEdit : ""}`}
                    title={editTodo ? "Update task" : "Add task"}
                >
                    <FaPlus />
                </button>
            </div>

            <div className={styles.hint}>
                {editTodo
                    ? "Editing mode: press Enter to update"
                    : "Tip: press Enter to add"}
            </div>
        </div>
    );
};

export default TodoInput;
