import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todo() {
  let [todo, setTodo] = useState([{ task: "Sample Task", id: uuidv4(), isMark: false }]);
  let [newTask, setNewTask] = useState("");

  let addNewTask = () => {
    setTodo([...todo, { task: newTask, id: uuidv4(), isMark: false }]);
  };

  let updateTodoValue = (event) => {
    // console.log(event.target.value);
    setNewTask(event.target.value);
  };

  let deleteTodo = (id) =>{
    setTodo((prevTodo) => prevTodo.filter((todo)=> todo.id != id
    ));    
  };

  let isMarkDone = (id) =>{
    setTodo((prevTodo) => (
      prevTodo.map((todo)=> {
        if(todo.id == id){
          return {...todo, isMark: true}
        } else{
            return todo;
        }
      })
    ))    
  };

  let markAllDone = () =>{
    setTodo((prevTodo) => (
      prevTodo.map((todo)=> {
          return {...todo, isMark: true}
      })
    ))    
  };

  return (
    <div className="todo">
      <h3>Add New Task</h3>
      <input
        placeholder="Add task"
        value={newTask}
        onChange={updateTodoValue}
      />{" "}
      &nbsp;
      <button onClick={addNewTask}>Add task</button>
      <hr />
      <h3>To Do List</h3>
      <ul>
        {todo.map((todo) => (
          <li key={todo.id}>
            <span style={todo.isMark ? { textDecoration: "line-through" } : {}}>{todo.task}</span> &nbsp;
            <button onClick={() =>isMarkDone(todo.id)}>Mark As Done</button>&nbsp;
            <button onClick={() =>deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={markAllDone}>Mark All As Done</button>
    </div>
  );
}
