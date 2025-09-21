import React from 'react'
 import Navbar from './Navbar'
 import Signin from './Signin'
 import Signup from './Signup'
import { Routes,Route } from 'react-router-dom'
import Home from './Home'
function App() {
  return (
    <Routes>
<Route  path='/signup' element={<Signup/>}/>

<Route  path='/signin' element={<Signin/>}/>
<Route  path='/home' element={<Home/>}/>
<Route  path='/navbar' element={<Navbar/>}/>
    </Routes>
  )
}

export default App
