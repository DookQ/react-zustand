import { useTodoStore } from "../../store/todoStore";
import { useState } from "react";

export function TodoForm() {
    const addTodo = useTodoStore((state) => state.addTodo);
    const [newTodo, setNewTodo] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTodo.trim() === "") return;
        addTodo(newTodo);
        setNewTodo("");
    };
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Enter a new todo"
            />
            <button type="submit">Add Todo</button>
        </form>
    );
}