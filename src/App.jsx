import React, { useState } from "react";

// React icons
import { IoMdAddCircle } from "react-icons/io";
import { IoMdCloseCircle } from "react-icons/io";

const App = () => {
  let [todoInput, setTodoInput] = useState();
  let [nextId, setnextId] = useState(1);
  let [todo, setTodo] = useState([]);

  let addInput = () => {
    if(todoInput =="") {
      alert("Please Enter a task")
    } else {
      let newTodo = [
        ...todo,
        {
          id: nextId,
          task: todoInput
        }
      ]
      setTodo(newTodo);
      setnextId(nextId+1);
    }
    setTodoInput("");
  }

  let removeTodo = (id) => {
    let updatdTodo = todo.filter((t)=>t.id!==id);
    setTodo(updatdTodo);
  }

  let removeTodoAll = () => {
    setTodo([]);
  }


  return (
    <div className="d-flex flex-column align-items-center">
      <h1 className="mt-5">To-Do Application</h1>
      <div className="container mt-5 w-50">
        <div className="input-group">
          <input
            type="text"
            className=" form-control"
            onChange={(e) => {
              setTodoInput(e.target.value);
            }}
            value={todoInput}
          />
          <button
            className="btn btn-primary d-flex justify-content-center align-items-center"
            onClick={addInput}
          >
            <IoMdAddCircle />
          </button>
        </div>
        <ul className="list-group mt-4">
          {todo.length!=0 && (
            <button
              className="bg-danger border-0 outline-0 my-4 p-2 text-light rounded-1"
              onClick={removeTodoAll}
            >
              Clear All
            </button>
          )}
          {todo.map((t, i) => {
            return (
              <li
                className="list-group-item d-flex justify-content-between align-items-center"
                key={i}
              >
                <p className="mt-3">
                  <span className="text-primary fw-bolder">{i + 1}.</span> {t.task}
                </p>
                <button
                  className="d-flex justify-content-center align-items-center btn-danger btn p-2"
                  onClick={() => removeTodo(t.id)}
                >
                  <IoMdCloseCircle />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default App;
