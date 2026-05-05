import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const TODO = [
  {todo:"Apprendre les bases de React",date:"04-05-2026"},
  {todo:"Comprendre React",date:"05-05-2026"},
  {todo:"Devenir Pro avec React",date:"06-05-2026"}
]

function App() {
  const DATE = new Date();
  const LISTE_TODO = [];
  TODO.forEach((element,index) => {
          LISTE_TODO.push(<Todo key={index} todo={element.todo} date={element.date}/>)
          
        });
  return <>
    <h1>Ma ToDoList</h1>
    <h2>Liste créer le : {DATE.toLocaleDateString()}</h2>
    <ul>
        {LISTE_TODO}
    </ul>
  </>
  
}

function Todo({todo, date}) {
    return <li>{todo} fait le : {date}</li>
}

export default App
