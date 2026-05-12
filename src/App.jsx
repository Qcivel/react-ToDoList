import { useState } from 'react'
import './App.css'


const TODO = [
  {
    todo:"Apprendre les bases de React",
    date:"04-05-2026", 
    checked:true,
    heure: 1,
    categorie: "travaille"
  },
  {
    todo:"Comprendre React",
    date:"05-05-2026", 
    checked:true,
    heure: 2,
    categorie: "formation"
  },
  {
    todo:"Devenir Pro avec React",
    date:"06-05-2026", 
    checked:false,
    heure: 3,
    categorie: "jeux"
  }
]

function App() {
  const [travaille, setTravaille] = useState(true)
  const [jeux, setJeux] = useState(true)
  const [formation, setFormation] = useState(true)

  const TODOLIST = TODO.filter(element=>{
    if(element.categorie == 'travaille' && !travaille==true){
      return false
    }if(element.categorie == 'formation' && !formation==true){
      return false
    }if(element.categorie == 'jeux' && !jeux==true){
      return false
    }
    return true
  })

  function handleSubmit(event){
    event.preventDefault()
    const INPUTS = document.querySelectorAll("input[type=text]")
    const TAB = Array.from(INPUTS)
    const MAPINPUTS = TAB.map(element=>element.value)
    console.log(MAPINPUTS)
  }
  const DATE = new Date();
  const LISTE_TODO = [];
  TODOLIST.forEach((element,index) => {
          LISTE_TODO.push(<Todo key={index} todo={element.todo} date={element.date} checked={element.checked} heureRestante={element.heure}/>)
        });
  return <>
    <h1>Ma ToDoList</h1>
    <h2>Liste créer le : {DATE.toLocaleDateString()}</h2>
    <ul>
        {LISTE_TODO}
    </ul>
    <Form onSubmit={event=>handleSubmit(event)}/>
    <section>
      <input type="checkbox" checked={travaille} onChange={()=>setTravaille(!travaille)}/> Travaille
      <input type="checkbox" checked={jeux} onChange={()=>setJeux(!jeux)}/> Jeux
      <input type="checkbox" checked={formation} onChange={()=>setFormation(!formation)}/> Formation
    </section>
  </>
}

//Composant Todo
function Todo({todo, date, checked, onClick, heureRestante}) {
  //Hook
  const [heure, setHeures] = useState(heureRestante)
  
  function handleClickMinus(){
    if (heure > 0 ){
      setHeures(heure - 1)
    }
  }

  function handleClickplus(){
    setHeures(heure + 1)
  }

  if(checked){
    return <li  className='green'>{todo} fait le : {date} à faire en {heure} heures <input type="checkbox" defaultChecked /><button onClick={handleClickMinus}>-</button><button onClick={handleClickplus}>+</button> </li> 
  }
  return <li className='red'>{todo} fait le : {date}</li>
}

// function TodoTernaire({todo, date, checked}) {
//   return checked ? (
//     <li className='green'>{todo} fait le : {date} <input type="checkbox" defaultChecked/> </li>): (
//     <li  className='red'>{todo} fait le : {date}</li>);
// }

// Composant Form
function Form({onSubmit}){
  function handleChange(event){
    console.log(event.target.value)
  }
  return <>
    <form action="" onSubmit={onSubmit}>
      <input onChange={(event)=>handleChange(event)} type="text" placeholder='La ToDo' />
      <input onChange={(event)=>handleChange(event)} type="text" placeholder='La Date' />
      <input type="submit" />
    </form>
  </>
}

export default App
