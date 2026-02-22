import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import AddTask from './pages/AddTask'
import EditTask from './pages/EditTask'
import TaskList from './pages/TaskList'

function App() {
 
  return (
    <>
     <Routes>
      <Route path='addtask' element={<AddTask/>}/>
      <Route path='edittask/:id' element={<EditTask/>}/>
      <Route path='/' element={<TaskList/>}/>
     </Routes>
    </>
  )
}

export default App
