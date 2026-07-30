import TodoItem from "./TodoItem";

export default function TodoList({ todos, statusHandler }) {
  return (
    <>
      <ul className="list-reset">
        {todos.map((todo, index) => (
          <TodoItem key={index} todo={todo} statusHandler={statusHandler} />
        ))}
      </ul>
    </>
  );
}
