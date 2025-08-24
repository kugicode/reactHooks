import './App.css'
import Todo from './components/Todo'
import Fruits from './components/fruits'
import Popup from './components/popup'
import { useState } from 'react'
import Counter from './components/Counter'

function App() {
const [popupOpen, setPopupOpen] = useState(false)

  return <Counter />


  return (
    <>
    <h1>MY Todos</h1>
    <div>
      <input type="text" onChange={(event) => {
        console.log(event.target.value)
      }} />
      <button onClick={() => setPopupOpen(true)}>Add to do</button>
    </div>
    <Todo task="Learn React" 
    /> {/* Creating multiple props */}
    <Todo task="Finsih ASAP Frontend"
    />
    <Todo task="Code"
    />
    <Fruits />

    <Counter number = {count}/>
    { popupOpen ? <Popup title ="Are you 100% sure?"/> : null}
    </>

  )
}

export default App
