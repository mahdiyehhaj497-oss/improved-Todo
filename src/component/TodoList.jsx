import TodoItem from "./TodoItem";

export default function TodoList({todos}){
    return (
      <>
        <ul className="list-reset">
          
                {
                    todos.map((todo) => <TodoItem key={todo.id} name={todo.name} status={todo.status}
                    />)
          }
        </ul>
      </>
    );
}
