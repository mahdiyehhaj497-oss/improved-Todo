import { createContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";


export let NewContext = createContext()

export default function AppDataProvider({children}) {
      const [todos, setTodos] = useState([
        { id: uuidv4(), name: "Eating breakfast", status: false },
        { id: uuidv4(), name: "goning to gym", status: true },
        { id: uuidv4(), name: "biking in mountain", status: false },
      ]);

      function addTodo(event) {
        if ((event.target.value = "")) {
        } else {
          if (event.key == "Enter") {
            let newTodo = {
              id: uuidv4(),
              name: event.target.value,
              status: false,
            };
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
        let updated2 = todos.filter((item) => {
          return item.id != todoId;
        });
        setTodos(updated2);
      }

      function changeHandler(todoId, newName) {
        let updateTodos3 = todos.map((item) => {
          if (item.id == todoId) {
            item.name == newName;
            return item;
          }
          return item;
        });
        setTodos(updateTodos3);
    }
    
    return (
        <NewContext.Provider value={{todos,addTodo,statusHandler,removeHandler,changeHandler}}>
{children}
        </NewContext.Provider>
    )
}