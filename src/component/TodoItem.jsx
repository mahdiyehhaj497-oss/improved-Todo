import DeleteTodo from "./DeleteTodo";
import EditTodo from "./EditTodo";

export default function TodoItem({todo,statusHandler}){
    return (
      <>
        <li className="relative flex items-center justify-between px-2 py-6 border-b">
          <div>
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => {statusHandler(todo.id);}}
            />
            <p className={`inline-block mt-1 ml-2 text-gray-600 ${todo.status===true ? "line-through" :""}`}>{todo.name}</p>
          </div>
          <button
            type="button"
            className="absolute right-0 flex items-center space-x-1"
          >
            <EditTodo />
            <DeleteTodo />
          </button>
        </li>
      </>
    );
}
