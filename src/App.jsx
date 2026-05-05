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
  </>
  
}

function Todo({todo, date, checked}) {
  if(checked){
    return <li className='green'>{todo} fait le : {date} <input type="checkbox" defaultChecked /></li> 
  }
  return <li className='red'>{todo} fait le : {date}</li>
}

function TodoTernaire({todo, date, checked}) {
  return checked ? (
  <li className='green'>{todo} fait le : {date} <input type="checkbox" defaultChecked/> </li>): (
   <li  className='red'>{todo} fait le : {date}</li>);
}

export default App
