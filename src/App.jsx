import './App.css'
import { Routes, Route } from 'react-router-dom'
import Register from './components/Register'
import FormSubmit from './components/FormSubmit'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/formsubmit' element={<FormSubmit/>}/>
    </Routes>
  )
}

export default App