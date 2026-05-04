import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const DATE = new Date();
  return <>
    <h1>Ma ToDoList</h1>
    <h2>Liste créer le : {DATE.toLocaleDateString()}</h2>
    <ul>
        <Todo todo={"Apprendre les bases de React"} date={"04-05-2026"}/>
        <Todo todo={"Comprendre React"} date={"05-05-2026"}/>
        <Todo todo={"Devenir Pro avec React"} date={"06-05-2026"}/>
    </ul>
  </>
  
}

function Todo({todo, date}) {
    return <li>{todo} fait le : {date}</li>
        
    
    
}

export default App
