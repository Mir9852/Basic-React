import React, { useState, useEffect } from "react";
import axios from "axios";

function Table() {
  const [todos,setTodos] = useState([]);

  function getTodos(){
    // console.log("Tes function")
    axios({
      method: "GET",
      url: 'http://localhost:3000/todos'
    })
    .then(todos => {
      // console.log(todos.data)
      setTodos(todos.data);
    })
    .catch(err => {
      console.log(err);
    })
  }

  useEffect(() => {
    getTodos()
    // console.log("Use Effect jalan")
  },[])
  
  return (
    <div className="app-table">
      <table border='1' cellSpacing='0'>
        <thead>
         <tr>
            <th>Id</th>
            <th>Task</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {
            todos.map(todo =>{
              return (
                <tr key={todo.id}>
                  <td>{todo.id}</td>
                  <td>{todo.task}</td>
                  <td>{
                        todo.status ? 'Done' : 'In Progress'
                  }</td>
                </tr>
              )
            })
          }
        </tbody> 
        </table>
      </div>
  )
}

export default Table;