import TodoItem from "./TodoItem";

export default function TodoList({ todos, statusHandler, removeHandler, changeHandler }) {
  return (
    <>
      <ul className="list-reset">
        {todos.map((todo, index) => (
          <TodoItem
            key={index}
            todo={todo}
            statusHandler={statusHandler}
            removeHandler={removeHandler}
            changeHandler={changeHandler}
          />
        ))}
      </ul>
    </>
  );
}
