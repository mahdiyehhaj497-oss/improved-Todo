import { useState } from "react";
import TodoList from "./TodoList";


export default function Todo() {

  
  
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
              <TodoList todos={todos} statusHandler={statusHandler} removeHandler={removeHandler} changeHandler={changeHandler} />
            </div>
          </div>
        </div>
      </>
    );
}
