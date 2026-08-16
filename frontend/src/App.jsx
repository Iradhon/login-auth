import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './components/Auth/regster'
import Login from './components/Auth/login'
import Home from './components/Page/home'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/home' element={<Home />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
