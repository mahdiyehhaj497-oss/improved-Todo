import { useState } from "react";
import TodoList from "./TodoList";
import { v4 as uuidv4 } from "uuid";

export default function Todo() {

    const [todos, setTodos] = useState([
      { id: uuidv4(), name: "Eating breakfast", status: false },
    { id: uuidv4(), name: "goning to gym", status: true },
      {id: uuidv4(), name: "biking in mountain", status: false },
    ]);
  
  function addTodo() {

    if (event.target.value ="") {
      
    } else {
      if (event.key == "Enter") {
        let newTodo = { id: uuidv4(), name:event.target.value, status: false };
        setTodos([...todos, newTodo]);
        event.target.value = "";
      }
    }
    
  }


  function statusHandler(todoId) {
    let updateTodos = todos.map((item) => {
      if (item.id === todoId) {
        item.status = !item.status;
        return item;
      }
      return item;
    });
    setTodos(updateTodos);
  }

  function removeHandler(todoId) {
    let updated2=todos.filter((item) => {
     return item.id !=todoId
    })
    setTodos(updated2)
  }

  function changeHandler() {
    
  }
  
    return (
      <>
        <div className="bg-gray-100">
          <div className="flex items-center justify-center h-screen">
            <div className="w-full px-4 py-8 mx-auto shadow lg:w-2/4  bg-white">
              <div className="flex items-center mb-6">
                <h1 className="mr-6 text-4xl font-bold text-blue-600">
                  To-Do Project | Mahdiyeh smailiy
                </h1>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="What needs to be done today?"
                  className="w-full px-2 py-3 border rounded outline-none border-grey-600"
                  onKeyDown={() => {
                    addTodo(event);
                  }}
                />
              </div>
              <TodoList todos={todos} statusHandler={statusHandler} removeHandler={removeHandler} />
            </div>
          </div>
        </div>
      </>
    );
}
