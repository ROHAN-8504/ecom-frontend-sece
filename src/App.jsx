import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import About from './pages/About'
import Home from './pages/Home'
import Products from './pages/Products'
import Header from './components/Header'
import Signin from './pages/Signin'
import Signup from './pages/Signup'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header/>
        <main className="main-content">
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/products' element={<Products/>} />
            <Route path='/signin' element={<Signin/>} />
            <Route path='/signup' element={<Signup/>} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App