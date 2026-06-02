import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './components/Auth/regster'
import Login from './components/Auth/login'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
