import React from 'react'
import { toast } from 'react-toastify';

const Read = (props) => {
    const todos = props.todos;
    const settodos = props.settodos;


    const deleteHandler = (id)=>{
        const filtertodos = todos.filter((todo) => todo.id != id)
        settodos(filtertodos)
        toast.error("todos deleted")
    } 

     const rendertodos = todos.map((todo) =>{
    return <li key={todo.id}>{todo.title} | <span onClick={()=>deleteHandler(todo.id)}>delete</span></li>
  })

  return (
    <div>
        <h1 style={{color:"tomato"}}>pending todo</h1>
        <ol>{rendertodos}</ol>
    </div>
  )
}

export default Read