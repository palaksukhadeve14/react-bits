import { useEffect, useState } from 'react'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'
import { useSelector } from 'react-redux'

function App() {

  const todos = useSelector(state=>state.todos)
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center pt-12 px-4">
      <div className="w-full max-w-xl flex flex-col items-center">
        <h1 className="text-white text-2xl font-bold mb-4">
          Learn about Redux Toolkit
        </h1>

        <AddTodo />
        <Todos />
      </div>
    </div>
  )
}


export default App
