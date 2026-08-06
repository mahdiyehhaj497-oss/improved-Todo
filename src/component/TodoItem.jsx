import { useContext, useState } from "react";
import DeleteTodo from "./DeleteTodoIcon";
import EditTodo from "./EditTodoIcon";
import { NewContext } from "./NewContext";

export default function TodoItem({todo}) {

let {changeHandler ,statusHandler}=useContext(NewContext)

  function closeInput(event) {
    if (event.key== "Enter") {
      changeHandler(todo.id, event.target.value)
      setEditMode(false)
  }
}

  let [editeMode, setEditMode] = useState(false);
  return (
    <>
      {editeMode ? (
        <input
          type="text"
          className="w-full px-2 py-3 border rounded outline-none border-grey-600"
          defaultValue={todo.name}
          onClick={() => closeInput()}
        />
      ) : (
        <li className="relative flex items-center justify-between px-2 py-6 border-b">
          <div>
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => {
                statusHandler(todo.id);
              }}
            />
            <p
              className={`inline-block mt-1 ml-2 text-gray-600 ${todo.status === true ? "line-through" : ""}`}
            >
              {todo.name}
            </p>
          </div>
          <button
            type="button"
            className="absolute right-0 flex items-center space-x-1"
          >
            <EditTodo setEditMode={setEditMode} changeHandler={changeHandler} />
            <DeleteTodo todo={todo}/>
          </button>
        </li>
      )}
    </>
  );
}
