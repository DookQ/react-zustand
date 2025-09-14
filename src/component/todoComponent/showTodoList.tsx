import { useTodoStore } from "../../store/todoStore";
export function ShowTodoList() {
    const { todoList, removeTodo } = useTodoStore();

    return (
        <>
            <ul>
                {todoList.map((todo, index) => (
                    <li key={index}>
                        {todo}
                        <button onClick={() => removeTodo(index)}>Remove</button>
                    </li>
                ))}
            </ul>
        </>
    );
}