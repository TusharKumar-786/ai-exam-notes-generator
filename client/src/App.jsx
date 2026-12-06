import React from 'react'
import Home from './pages/Home'
import Auth from './pages/Auth'

function App() {
  return (
    <>
    <Routes>
      <Routes path='/'element={Home}/>
      <Routes path='/Auth'element={Auth}/>
    </Routes>
    </>
  )
}

export default App