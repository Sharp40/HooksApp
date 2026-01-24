import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ScrambleWords } from './05-useReducer/ScrambleWords'
// import { TasksApp } from './05-useReducer/TasksApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <TasksApp /> */}
    <ScrambleWords />
  </StrictMode>,
)
