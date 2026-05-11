import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const TODO = [
  {todo:"Apprendre les bases de React",date:"04-05-2026", checked:true},
  {todo:"Comprendre React",date:"05-05-2026", checked:true},
  {todo:"Devenir Pro avec React",date:"06-05-2026", checked:false}
]

function App() {
  function handleSubmit(event){
    event.preventDefault()
    const INPUTS = document.querySelectorAll("input[type=text]")
    const TAB = Array.from(INPUTS)
    const MAPINPUTS = TAB.map(element=>element.value)
    console.log(MAPINPUTS)
  }
  const DATE = new Date();
  const LISTE_TODO = [];
  TODO.forEach((element,index) => {
          LISTE_TODO.push(<Todo key={index} todo={element.todo} date={element.date} checked={element.checked}/>)
        });
  return <>
    <h1>Ma ToDoList</h1>
    <h2>Liste créer le : {DATE.toLocaleDateString()}</h2>
    <ul>
        {LISTE_TODO}
    </ul>
    <Form onSubmit={event=>handleSubmit(event)}/>
  </>
}

function Todo({todo, date, checked, onClick}) {
  function handleClick(todo){
    alert(todo)
  }
  if(checked){
    return <li onClick={()=>handleClick(todo)} className='green'>{todo} fait le : {date} <input type="checkbox" defaultChecked /></li> 
  }
  return <li className='red'>{todo} fait le : {date}</li>
}

function TodoTernaire({todo, date, checked}) {
  return checked ? (
    <li className='green'>{todo} fait le : {date} <input type="checkbox" defaultChecked/> </li>): (
    <li  className='red'>{todo} fait le : {date}</li>);
}

// Composant Form
function Form({onSubmit}){
  function handleChange(event){
    console.log(event.target.value)
  }
  return <>
    <form action="" onSubmit={onSubmit}>
      <input onChange={(event)=>handleChange(event)} type="text" placeholder='La ToDo' />
      <input onChange={(event)=>handleChange(event)} type="text" placeholder='La Date' />
      <input  type="submit" />
    </form>
  </>
}

export default App
