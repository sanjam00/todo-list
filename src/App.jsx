import { useState } from 'react'
import './App.css'
import NewTaskForm from './components/NewTaskForm'
import SearchBar from './components/SearchBard'
import TaskContainer from './components/TaskContainer'

function App() {

  return (
    <>
      <h1>SPA to-do list application</h1>

      <NewTaskForm />
      <SearchBar />
      <TaskContainer />
    </>
  )
}

export default App
