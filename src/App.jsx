import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const date = new Date();
  return <>
    <h1>Ma ToDoList</h1>
    <h2>Liste créer le : {date.toLocaleDateString()}</h2>
    <Todo/>
  </>
  
}

function Todo() {
    return <ul>
        <li>Créer un projet React</li>
        <li>Créer une liste</li>
    </ul>
    
}

export default App
