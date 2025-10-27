import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import { ProtectedRoutes } from './components/ProtectedRoutes'
import { FormRegister } from './pages/FormRegister'
import { FormLogin } from './pages/FormLogin'
import { Home } from './pages/Home'


import { useSupabaseAuthSync } from './hooks/useSupabaseAuthSync'

function App() {
  //modularized
  useSupabaseAuthSync()

  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormRegister />} />
        <Route path="/login" element={<FormLogin />} />
        <Route path="/home" element={
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>} />
      </Routes>
    </Router>
  )
}

export default App
