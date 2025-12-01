import React, { useState, useEffect} from 'react';
import axios from 'axios';

function Form() {
    const [task, setTask] = useState("");
    const [todos,setTodos] = useState([]);

    useEffect(() => {
        submitHandler();
    },[]);

    const submitHandler = () =>{
        const lastId = todos.length > 0 ? todos[todos.length - 1].id : 1;
        const newId = lastId + 1;

       axios({
            method: "POST",
            url: 'http://localhost:3000/todos',
            data: {
                id: newId,
                task: task,
                status : false
            }
       })
       .then(result => {
        console.log(result.data);
        setTodos([...todos, result.data]);
       })
       .catch(err => {
        console.log(err)
       });
    }

    return (
        <div className="app-form">
            <div className="form-item">
                <input type="text" onChange={(e) => setTask(e.target.value)}></input>
            </div>
            <div className="form-item">
                <button onClick={() => submitHandler()}>+ Add Task</button>
            </div>
        </div>
    )
}

export default Form;